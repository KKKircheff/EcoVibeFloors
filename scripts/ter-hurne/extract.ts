import type { Page } from '@playwright/test';
import type { PriceListEntry } from './price-lists';

export type ScrapedProduct = {
    articleNo: string;
    url: string;
    name: string | null;
    subtitle: string | null;
    ean: string | null;
    // Prices are not on the public page. They come from our price-list md files.
    priceList: {
        listPrice: number | null;
        currency: 'EUR';
        unit: PriceListEntry['unit'];
        productLine: string;
        section: string;
        file: string;
        priceNote: string | null;
    };
    dimensions: { lengthMm: number | null; widthMm: number | null; heightMm: number | null; raw: string | null };
    packContent: { m2: number | null; pieces: number | null; raw: string | null };
    specs: Record<string, string>;
    description: string | null;
    images: { url: string; alt: string }[];
    downloads: { title: string; group: string; url: string }[];
    scrapedAt: string;
};

type RawPage = {
    name: string | null;
    subtitle: string | null;
    dimensionsText: string | null;
    packText: string | null;
    specRows: { label: string; value: string }[];
    description: string[];
    images: { url: string; alt: string }[];
    downloads: { title: string; group: string; url: string }[];
};

// Everything that needs the DOM runs in one evaluate call; parsing of numbers stays in Node below.
async function readDom(page: Page): Promise<RawPage> {
    // tsx (esbuild) wraps named functions with a __name helper that does not exist in the browser.
    await page.evaluate('globalThis.__name = globalThis.__name || ((f) => f)');
    return page.evaluate(() => {
        const text = (el: Element | null | undefined) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
        const q = (sel: string) => document.querySelector(sel);

        const specRows = [...document.querySelectorAll('.product-detail-technical-data__row')].map((row) => ({
            label: text(row.querySelector('.product-detail-technical-data__title')),
            value: text(row.querySelector('.product-detail-technical-data__content')),
        }));

        // The slider clones slides, so the same image can appear many times: de-duplicate later.
        const images = [...document.querySelectorAll('img.gallery-slider-image')]
            .map((img) => {
                const el = img as HTMLImageElement;
                const srcset = el.getAttribute('data-srcset') || el.getAttribute('srcset') || '';
                const largestFromSrcset = srcset
                    .split(',')
                    .map((s) => s.trim().split(/\s+/))
                    .filter((p) => p[0])
                    .sort((a, b) => parseInt(b[1] ?? '0', 10) - parseInt(a[1] ?? '0', 10))[0]?.[0];
                const url =
                    el.getAttribute('data-full-image') || largestFromSrcset || el.getAttribute('data-src') || el.getAttribute('src') || '';
                return { url, alt: el.getAttribute('alt') ?? '' };
            })
            .filter((i) => i.url && !i.url.startsWith('data:'));

        const downloads = [...document.querySelectorAll('.th-product-document-list__item')].map((li) => ({
            group: text(li.querySelector('.th-product-document-list__group')),
            title: text(li.querySelector('.th-product-document-list__filename')),
            url: (li.querySelector('a.th-product-document-list__download') as HTMLAnchorElement | null)?.href ?? '',
        }));

        const description = [
            q('.product-detail-description-text'),
            q('.product-detail-description'),
            q('.cms-element-product-description'),
        ]
            .map((el) => text(el))
            .filter(Boolean);

        return {
            name: text(q('h1.product-detail-name')) || null,
            subtitle: text(q('.product-detail-manufacturer-link')) || null,
            dimensionsText: text(q('.product-detail-dimensions')) || null,
            packText: text(q('.product-detail-package-price')) || null,
            specRows,
            description,
            images,
            downloads,
        };
    });
}

// "70.51" and "1.234,56" and "€ 70,51" all appear on shops; handle both separators.
export function parseNumber(s: string | null | undefined): number | null {
    if (!s) return null;
    const m = s.match(/\d[\d.,]*/);
    if (!m) return null;
    let n = m[0];
    if (n.includes(',') && n.includes('.')) {
        n = n.lastIndexOf(',') > n.lastIndexOf('.') ? n.replace(/\./g, '').replace(',', '.') : n.replace(/,/g, '');
    } else if (n.includes(',')) {
        n = n.replace(',', '.');
    }
    const v = Number(n);
    return Number.isFinite(v) ? v : null;
}

export function parseDimensions(raw: string | null) {
    const m = raw?.match(/(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)/i);
    return {
        lengthMm: m ? parseNumber(m[1]) : null,
        widthMm: m ? parseNumber(m[2]) : null,
        heightMm: m ? parseNumber(m[3]) : null,
        raw,
    };
}

export async function extractProduct(page: Page, entry: PriceListEntry, url: string): Promise<ScrapedProduct> {
    const articleNo = entry.articleNo;
    const raw = await readDom(page);

    const specs: Record<string, string> = {};
    for (const { label, value } of raw.specRows) {
        if (!label) continue;
        // The page repeats some labels (e.g. "Product name"): keep the first, suffix real conflicts.
        if (!(label in specs)) specs[label] = value;
        else if (specs[label] !== value) specs[`${label} (2)`] = value;
    }

    const seen = new Set<string>();
    const images = raw.images.filter((i) => (seen.has(i.url) ? false : (seen.add(i.url), true)));

    const packM2 = raw.packText?.match(/(\d+(?:[.,]\d+)?)\s*m²/);
    const packPieces = specs['Quantity in packaging unit']?.match(/^(\d+)/);

    return {
        articleNo,
        url,
        name: raw.name,
        subtitle: raw.subtitle,
        ean: specs['EAN-Code'] ?? null,
        priceList: {
            listPrice: entry.listPrice,
            currency: 'EUR',
            unit: entry.unit,
            productLine: entry.productLine,
            section: entry.section,
            file: entry.file,
            priceNote: entry.priceNote,
        },
        dimensions: parseDimensions(raw.dimensionsText ?? specs['Dimensions'] ?? null),
        packContent: {
            m2: packM2 ? parseNumber(packM2[1]) : null,
            pieces: packPieces ? Number(packPieces[1]) : null,
            raw: raw.packText,
        },
        specs,
        description: raw.description.length ? raw.description.join('\n\n') : null,
        images,
        downloads: raw.downloads.filter((d) => d.url),
        scrapedAt: new Date().toISOString(),
    };
}
