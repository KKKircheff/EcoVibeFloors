/**
 * Pure mapping: one scraped Ter Hürne product -> product draft + cost record + image list.
 * No Firebase here, so the mapping can be read and checked on its own.
 * Rules follow docs/briefs/step4b-import.md.
 */
import {
    calculateShopPrice,
    netFromListPrice,
    rrpFromListPrice,
    TER_HURNE_RRP_FACTOR,
    type DiscountGroup,
    type PricingSettings,
} from '@/lib/pricing/calculate';
import type { PriceUnit, ProductPattern } from '@/types/products';
import type { ScrapedProduct } from './extract';
import { normalizeImages, type ImageRef } from './import-images';

export const COST_SOURCE = 'price-list 2026-07-01';

export type Installation = 'click' | 'glue' | 'glue-down' | 'mounted';

export type MappedProduct = {
    articleNo: string;
    slug: string;
    collection: string;
    pattern: ProductPattern;
    productLine: string;
    series?: string;
    designFamily: string;
    discountGroup: DiscountGroup;
    priceUnit: PriceUnit;
    installationSystem: Installation;
    product: Record<string, unknown>;
    cost: Record<string, unknown>; // no updatedAt: the writer adds a server timestamp
    images: ImageRef[];
    warnings: string[];
};

// Accents are stripped on purpose: "Sōya" and "Hürne" must give plain URL-safe slugs.
export function kebab(s: string): string {
    return s
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

const FORMAT_WORDS = /\s+(long plank|extra-wide plank|wide plank|natural stone|3-strip|plank|tile|panel|slat|herringbone|chevron|large|medium|small)$/i;

// LVT and SPC versions of one design share the decor name, so strip only trailing format words.
function designFamilyOf(scraped: ScrapedProduct): string {
    let n = (scraped.specs['Product name'] || scraped.name || scraped.articleNo).trim();
    while (FORMAT_WORDS.test(n)) n = n.replace(FORMAT_WORDS, '');
    return kebab(n);
}

type Classified = {
    collection: string;
    productLine: string;
    series?: string;
    group: DiscountGroup;
    patternOverride?: ProductPattern;
};

// Section text is "<list title> — <section>". Only the part after the dash carries the series.
function classify(s: ScrapedProduct): Classified {
    const { file, section } = s.priceList;
    const part = section.split(' — ').slice(1).join(' — ') || section;
    const design = (s.specs.Design ?? '').toLowerCase();
    const evoOlio = /\bolio\b/i.test(part) ? 'olio' : /\bevo\b/i.test(part) ? 'evo' : undefined;

    switch (file) {
        case '01_real_wood_parquet.md':
            return {
                collection: 'parquet',
                productLine: 'naturholz',
                series: evoOlio ?? kebab(part.split(' ')[0]),
                group: 'standard',
            };
        case '02_hywood.md':
            return { collection: 'hybrid-wood', productLine: 'hywood', series: evoOlio, group: 'standard' };
        case '03_dureco_floor.md':
            return {
                collection: 'dureco',
                productLine: 'dureco',
                series: /silent/i.test(part) ? 'silent' : 'strong',
                group: 'standard',
            };
        case '06_soya_lvt.md': {
            const line = section.match(/Tiles\s*(\d)/i)?.[1] === '2' ? 'soya-2' : 'soya-1';
            const series = (part.match(/–\s*(Pro|Comfort|Perform|Solid)/i)?.[1] ?? '').toLowerCase();
            // Pro and Comfort are glued/clicked LVT. Perform and Solid are the 6 mm rigid (SPC) lines.
            const collection = series === 'perform' || series === 'solid' ? 'spc' : 'lvt';
            return { collection, productLine: line, series: series || undefined, group: 'standard' };
        }
        case '05_avatara_design_floor.md': {
            const series = /perform/i.test(part) ? 'perform' : 'pro';
            return {
                collection: series === 'perform' ? 'spc' : 'lvt',
                productLine: 'avatara',
                series,
                group: 'standard',
            };
        }
        case '01_uniquedesign_panels.md':
        case '02_silentdesign_acoustic_panels.md':
            return {
                collection: 'wall-panels',
                productLine: file.startsWith('01_unique') ? 'uniquedesign' : 'silentdesign',
                series: kebab(part.replace(/\(.*\)/, '')),
                group: 'standard',
                patternOverride: 'panel',
            };
        case '03_silentdesign_livingwall.md':
            return {
                collection: 'wall-panels',
                productLine: 'livingwall',
                series: kebab(part),
                group: 'accessories',
                patternOverride: 'accessory',
            };
        default:
            // divisio-room-divider-products.md. Only the two real slats are slats; strips and sets are accessories.
            return {
                collection: 'room-divider',
                productLine: 'divisio',
                group: 'divisio',
                patternOverride: design === 'oval slat' || design === 'square slat' ? 'slat' : 'accessory',
            };
    }
}

function patternFromDesign(design: string): ProductPattern | null {
    const d = design.toLowerCase();
    if (d.includes('herringbone')) return 'herringbone';
    if (d.includes('chevron')) return 'chevron';
    if (d.includes('natural stone') || d.includes('tile') || d.includes('square')) return 'tile';
    if (d.includes('plank') || d.includes('strip')) return 'plank';
    return null;
}

const yes = (v: string | undefined) => (v ?? '').trim().toLowerCase() === 'yes';
const years = (v: string | undefined) => (!v ? undefined : /^\d+$/.test(v.trim()) ? `${v.trim()} years` : v.trim());

function buildSpecifications(s: ScrapedProduct, installation: Installation) {
    const sp = s.specs;
    const num = (n: number | null) => (n == null ? undefined : String(n));

    const dimensions = {
        length: num(s.dimensions.lengthMm),
        width: num(s.dimensions.widthMm),
        thickness: num(s.dimensions.heightMm),
    };

    const heating = sp['suitable for underfloor heating'];
    const waterCode = yes(sp['wetroom-safe']) ? 'excellent' : yes(sp['Aqua protected']) ? 'good' : undefined;

    const environmental = [
        sp['Blue Angel'] ? 'Blue Angel' : null,
        yes(sp.FSC) ? 'FSC' : null,
        sp.PEFC && sp.PEFC.toLowerCase() !== 'no' ? 'PEFC' : null,
        sp.Floorscore && sp.Floorscore.toLowerCase() !== 'no' ? 'FloorScore' : null,
    ].filter(Boolean) as string[];

    const residential = years(sp['Warranty (years)']);
    const commercial = years(sp['Garantie gewerblich']);

    return {
        dimensions,
        appearance: { surfaceColourName: sp['Surface-Colour name'], surface: sp.Surface },
        installation: {
            methodCode: installation,
            vGroove: sp.Bevel_Groove,
            clickSystem: installation === 'click' ? sp.Connection : undefined,
            coveragePerPack: s.packContent.m2 ? `${s.packContent.m2} m²` : undefined,
        },
        performance: {
            underfloorHeatingCode: heating ? (yes(heating) ? 'suitable' : 'not-suitable') : undefined,
            waterResistanceCode: waterCode,
        },
        certifications: {
            warranty: residential || commercial ? { residential: residential ?? '', commercial: commercial ?? '' } : undefined,
            countryCode: 'germany',
            emissions: sp.VOC,
            environmental: environmental.length ? environmental : undefined,
            safety: sp['Slip resistance'],
        },
        usageClass: sp['usage class'],
        wearLayerMm: sp['Wear layer approx. (mm)'],
        // Raw copy of everything the supplier page lists, so no data is lost.
        general: sp,
    };
}

export function mapProduct(s: ScrapedProduct, settings: PricingSettings): MappedProduct {
    const warnings: string[] = [];
    const name = s.name ?? s.specs['Product name'] ?? s.articleNo;
    const c = classify(s);

    let pattern = c.patternOverride ?? patternFromDesign(s.specs.Design ?? '');
    if (!pattern) {
        pattern = 'plank';
        warnings.push(`${s.articleNo}: unknown Design "${s.specs.Design ?? ''}" -> plank`);
    }

    const connection = (s.specs.Connection ?? '').toUpperCase();
    const installationSystem: Installation =
        c.collection === 'wall-panels' || c.collection === 'room-divider'
            ? 'mounted'
            : connection === 'GLUE DOWN'
              ? 'glue-down'
              : connection.startsWith('TONGUE')
                ? 'glue'
                : 'click';

    const priceUnit: PriceUnit = s.packContent.m2 ? 'm2' : 'piece';

    // Divisio's file holds RRP incl. the 4.9% surcharge, so the list price is derived from it.
    const isDivisio = c.collection === 'room-divider';
    const fileRrp = s.priceList.listPrice ?? 0;
    const listPrice = isDivisio ? Math.round((fileRrp / TER_HURNE_RRP_FACTOR) * 10000) / 10000 : fileRrp;
    const net = netFromListPrice(listPrice, c.group, settings);
    const rrp = isDivisio ? fileRrp : rrpFromListPrice(listPrice);
    const price = calculateShopPrice({ net, priceUnit }, settings, c.collection);

    const slug = `${kebab(name)}-${s.articleNo}`;
    const images = normalizeImages(s.images);
    const designFamily = designFamilyOf(s);
    const description = s.description ?? '';
    const lineLabel = `Ter Hürne ${c.productLine}`;
    const seo = {
        title: `${name} | ${lineLabel}`,
        description: (description || name).replace(/\s+/g, ' ').slice(0, 155),
        keywords: [] as string[],
    };

    const product = {
        sku: s.articleNo,
        slug,
        collection: c.collection,
        pattern,
        installationSystem,
        price,
        gtin: s.ean ?? undefined,
        brand: 'ter-hurne',
        productLine: c.productLine,
        series: c.series,
        designFamily,
        origin: 'de',
        priceUnit,
        images: images.map((i) => i.file),
        imageAlt: { en: name, bg: name },
        i18n: {
            // Product names are not translated (docs/brand/glossary.md). The BG text comes in the later text step.
            en: { name, description, seo },
            bg: { name, description: '', seo },
        },
        metadata: {
            status: 'draft',
            dataSource: 'ter-hurne-import',
            totalImages: images.length,
            imageSizes: ['thumbnail', 'full'],
            createdAt: new Date().toISOString(),
        },
        specifications: buildSpecifications(s, installationSystem),
        dimensions: {
            length: s.dimensions.lengthMm ?? undefined,
            width: s.dimensions.widthMm ?? undefined,
            thickness: s.dimensions.heightMm ?? undefined,
        },
        sourceUrl: s.url,
    };

    const cost = {
        slug,
        sku: s.articleNo,
        listPrice,
        discountGroup: c.group,
        net,
        rrp,
        priceUnit,
        currency: 'EUR',
        source: COST_SOURCE,
    };

    return {
        articleNo: s.articleNo,
        slug,
        collection: c.collection,
        pattern,
        productLine: c.productLine,
        series: c.series,
        designFamily,
        discountGroup: c.group,
        priceUnit,
        installationSystem,
        product,
        cost,
        images,
        warnings,
    };
}

/** Firestore rejects undefined values. JSON round-trip drops them (all values here are plain data). */
export function stripUndefined<T>(v: T): T {
    return JSON.parse(JSON.stringify(v)) as T;
}
