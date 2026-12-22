/**
 * Builds the chat knowledge chunks for products (module, called by embed-knowledge.ts).
 *
 * Reads Firestore `products` (the single runtime source), keeps only public products, and writes
 * one text per product and locale. NO price goes into the text or the chunk: the chat must not know prices.
 */

import type {Firestore} from 'firebase-admin/firestore';
import {Timestamp} from 'firebase-admin/firestore';
import type {ChunkMetadata} from '@/lib/chat-ai-assistant/types';
import type {Product} from '@/types/products';
import {isValidPattern} from '@/types/products';
import {isPublicStatus, isRetiredProduct} from '@/lib/products/visibility';
import {
    isCataloguePattern,
    isCatalogueCollection,
    isParquetPattern,
    isParquetSource,
    toRouteCollection,
} from '@/lib/products/catalogue';
import {nameWithVariant} from '@/lib/products/displayName';
import {resolveOrigin} from '@/lib/products/origin';
import {productCertificates, productTechnologies} from '@/lib/products/certificates';
import {getStorageUrl} from '@/lib/utils/getStorageUrl';
import {knowledgeDocId} from './shared/embedding-utils';
import en from '@/messages/en.json';
import bg from '@/messages/bg.json';

type Locale = 'en' | 'bg';
export const LOCALES: Locale[] = ['bg', 'en'];

// Labels live here, in the language of the chunk, so the model gets one clean language per text.
const LABELS: Record<Locale, Record<string, string>> = {
    en: {
        product: 'Product',
        brand: 'Brand',
        line: 'Product line',
        category: 'Category',
        pattern: 'Pattern',
        installation: 'Installation',
        size: 'Size (L × W × T)',
        wear: 'Wear layer',
        usage: 'Usage class',
        wet: 'Suitable for wet rooms',
        heating: 'Underfloor heating',
        warranty: 'Warranty',
        origin: 'Made in',
        certs: 'Certificates',
        tech: 'Technologies',
        features: 'Key features',
        yes: 'yes',
        no: 'no',
        years: 'years',
        residential: 'residential',
        commercial: 'commercial',
    },
    bg: {
        product: 'Продукт',
        brand: 'Марка',
        line: 'Серия',
        category: 'Категория',
        pattern: 'Подредба',
        installation: 'Монтаж',
        size: 'Размер (дължина × ширина × дебелина)',
        wear: 'Износващ слой',
        usage: 'Клас на натоварване',
        wet: 'Подходящ за влажни помещения',
        heating: 'Подово отопление',
        warranty: 'Гаранция',
        origin: 'Произход',
        certs: 'Сертификати',
        tech: 'Технологии',
        features: 'Основни характеристики',
        yes: 'да',
        no: 'не',
        years: 'години',
        residential: 'жилищно',
        commercial: 'търговско',
    },
};

const BRAND: Record<string, string> = {
    'ter-hurne': 'Ter Hürne',
    dig: 'Dutch Interior Group',
    hywood: 'Hywood',
};
const INSTALL: Record<Locale, Record<string, string>> = {
    en: {click: 'click', glue: 'glued', 'glue-down': 'glued', mounted: 'mounted'},
    bg: {click: 'клик', glue: 'лепене', 'glue-down': 'лепене', mounted: 'монтаж'},
};
const ORIGIN: Record<Locale, Record<string, string>> = {
    en: {de: 'Germany', nl: 'the Netherlands'},
    bg: {de: 'Германия', nl: 'Нидерландия'},
};
const CERT_NAMES: Record<string, string> = {
    'voc-a-plus': 'VOC A+',
    pefc: 'PEFC',
    epd: 'EPD',
    fsc: 'FSC',
};
const CERT_BLUE_ANGEL: Record<Locale, string> = {en: 'Blue Angel', bg: 'Син ангел'};
const TECH_NAMES: Record<string, string> = {
    'nature-protec-evo': 'Nature Protec EVO',
    'nature-protec-olio': 'Nature Protec OLIO',
    clickiteasy: 'CLICKitEASY',
    'clickiteasy-pro': 'CLICKitEASY Pro',
    'clickiteasy-hb': 'CLICKitEASY HB',
    lockiteasy: 'LOCKitEASY',
    'smartconnect-pro-aqua': 'SmartConnect Pro Aqua',
    'multisense-protec': 'MultiSense Protec',
    talcusan: 'Talcusan',
    'aqua-seal': 'Aqua Seal',
    'wood-powder': 'Wood Powder',
};
const TECH_CORUNDUM: Record<Locale, string> = {en: 'Corundum surface', bg: 'Повърхност с корунд'};

const MESSAGES = {en, bg} as unknown as Record<Locale, {collections?: {names?: Record<string, string>}; patterns?: Record<string, string>}>;

const yesNo = (v: unknown): boolean | undefined => {
    const s = String(v ?? '').trim().toLowerCase();
    if (/^(yes|ja|true|да)$/.test(s)) return true;
    if (/^(no|nein|false|не)$/.test(s)) return false;
    return undefined;
};

const num = (v: unknown): string | undefined => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? String(n) : undefined;
};

/** Does a public page exist for this product? Same rules as app/sitemap.ts and the route folders. */
function hasPage(p: Product): boolean {
    if (isParquetSource(p.collection)) return isParquetPattern(p.pattern);
    if (isCatalogueCollection(p.collection)) return isCataloguePattern(p.collection, p.pattern);
    if (p.collection === 'hybrid-wood') return isValidPattern(p.pattern);
    return false;
}

function productText(p: Product, locale: Locale): string {
    const L = LABELS[locale];
    const content = p.i18n[locale];
    const g = p.specifications?.general ?? {};
    const lines: string[] = [];
    const add = (label: string, value: string | undefined) => {
        if (value) lines.push(`${label}: ${value}`);
    };

    add(L.product, nameWithVariant(content));
    add(L.brand, p.brand ? BRAND[p.brand] ?? p.brand : undefined);
    add(L.line, [p.productLine, p.series, g.Collection].filter(Boolean).join(' / ') || undefined);

    const route = toRouteCollection(p.collection);
    add(L.category, MESSAGES[locale].collections?.names?.[route] ?? route);
    add(L.pattern, MESSAGES[locale].patterns?.[p.pattern] ?? p.pattern);

    const connection = g.Connection ?? p.specifications?.installation?.clickSystem;
    add(
        L.installation,
        [INSTALL[locale][p.installationSystem], connection].filter(Boolean).join(', ') || undefined
    );

    const d = p.specifications?.dimensions;
    const len = num(d?.length ?? p.dimensions?.length);
    const wid = num(d?.width ?? p.dimensions?.width);
    const thk = num(d?.thickness ?? p.dimensions?.thickness);
    add(L.size, len || wid || thk ? `${len ?? '?'} × ${wid ?? '?'} × ${thk ?? '?'} mm` : undefined);

    const wear = num(g['Wear layer approx. (mm)'] ?? p.topLayer);
    add(L.wear, wear ? `${wear} mm` : undefined);
    add(L.usage, g['usage class']);

    const wet = yesNo(g['wetroom-safe']);
    add(L.wet, wet === undefined ? undefined : wet ? L.yes : L.no);

    const heatingRaw = g['suitable for underfloor heating'];
    const heating =
        yesNo(heatingRaw) ??
        (p.specifications?.performance?.underfloorHeatingCode
            ? p.specifications.performance.underfloorHeatingCode === 'suitable'
            : undefined);
    add(L.heating, heating === undefined ? undefined : heating ? L.yes : L.no);

    const w = p.specifications?.certifications?.warranty ?? p.i18n[locale].specifications?.certifications?.warranty;
    const years = num(g['Warranty (years)']);
    add(
        L.warranty,
        years
            ? `${years} ${L.years}`
            : typeof w === 'string'
              ? w
              : w
                ? `${w.residential} (${L.residential}), ${w.commercial} (${L.commercial})`
                : undefined
    );

    const origin = resolveOrigin(p);
    add(L.origin, origin ? ORIGIN[locale][origin] : undefined);

    const certs = productCertificates(p).map((id) => (id === 'blue-angel' ? CERT_BLUE_ANGEL[locale] : CERT_NAMES[id]));
    add(L.certs, certs.join(', ') || undefined);
    const techs = productTechnologies(p).map((id) => (id === 'corundum-surface' ? TECH_CORUNDUM[locale] : TECH_NAMES[id]));
    add(L.tech, techs.filter(Boolean).join(', ') || undefined);

    if (content.description) lines.push('', content.description);
    if (content.features?.length) {
        lines.push('', `${L.features}:`, ...content.features.map((f) => `• ${f}`));
    }
    return lines.join('\n').trim();
}

export interface ProductBuild {
    chunks: ChunkMetadata[];
    /** route category → locale → number of chunks */
    counts: Record<string, Record<string, number>>;
    skipped: string[];
}

export async function buildProductChunks(db: Firestore): Promise<ProductBuild> {
    const snap = await db.collection('products').get();
    const chunks: ChunkMetadata[] = [];
    const counts: ProductBuild['counts'] = {};
    const skipped: string[] = [];

    for (const doc of snap.docs) {
        // Timestamps are dropped: they are not needed in the text and would break plain-object use.
        const data = Object.fromEntries(Object.entries(doc.data()).filter(([, v]) => !(v instanceof Timestamp)));
        const p = {...data, slug: doc.id} as unknown as Product;

        // NODE_ENV 'production' on purpose: drafts must never reach the chat, whatever the shell has set.
        if (!isPublicStatus(p.metadata?.status, {NODE_ENV: 'production'})) continue;
        if (isRetiredProduct(p)) continue;
        if (!hasPage(p)) {
            skipped.push(`${p.sku ?? doc.id} (${p.collection}/${p.pattern}): no public page`);
            continue;
        }
        if (!p.i18n?.bg || !p.i18n?.en) {
            skipped.push(`${p.sku ?? doc.id}: missing bg or en text`);
            continue;
        }

        const route = toRouteCollection(p.collection);
        const image = p.images?.[0] ? getStorageUrl(p.collection, p.pattern, p.sku, p.images[0]).full : undefined;

        for (const locale of LOCALES) {
            chunks.push({
                id: knowledgeDocId(locale, `product-${p.slug}`, 0),
                text: productText(p, locale),
                locale,
                contentType: 'product',
                category: route,
                sourceId: p.slug,
                sourceUrl: `/${locale}/${route}/${p.pattern}/${p.slug}`,
                sourceTitle: nameWithVariant(p.i18n[locale]),
                imageUrl: image,
            });
            counts[route] ??= {};
            counts[route][locale] = (counts[route][locale] ?? 0) + 1;
        }
    }
    return {chunks, counts, skipped};
}
