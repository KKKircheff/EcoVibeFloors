/**
 * Category filters. Pure on purpose (no Firebase, no React): the pages, the browser grid and the
 * read-only facet script all use the same rules, so what the script prints is what the buyer sees.
 *
 * Why derive values here and not store them: supplier data is raw English text
 * (specifications.general). One mapping function turns it into short codes; messages turn codes into BG/EN words.
 */
import type { CardProduct, InfoPart, Product } from '@/types/products';
import { resolveOrigin } from '@/lib/products/origin';

export type FilterCategory =
    | 'parquet'
    | 'spc'
    | 'lvt'
    | 'hybrid-wood'
    | 'dureco'
    | 'wall-panels'
    | 'room-divider';

export type FilterKey =
    | 'origin'
    | 'wood'
    | 'finish'
    | 'grade'
    | 'system'
    | 'thickness'
    | 'length'
    | 'width'
    | 'brand'
    | 'series'
    | 'look'
    | 'collection'
    | 'version'
    | 'type'
    | 'colour'
    | 'format'
    | 'decor';

/** Codes per filter. A product has no value (empty array) when the data has none: it never matches an active filter. */
export type FilterValues = Partial<Record<FilterKey, string[]>>;
export type FilterSelection = Partial<Record<FilterKey, string[]>>;

export type FilterItem = { product: CardProduct; values: FilterValues };
export type FacetOption = { code: string; count: number };
export type Facet = { key: FilterKey; options: FacetOption[]; visible: boolean };

export const CATEGORY_FILTERS: Record<FilterCategory, readonly FilterKey[]> = {
    parquet: ['origin', 'wood', 'finish', 'grade', 'system', 'thickness', 'length', 'width'],
    spc: ['brand', 'series', 'look', 'system', 'thickness', 'width', 'length'],
    lvt: ['brand', 'series', 'look', 'system', 'thickness', 'width', 'length'],
    'hybrid-wood': ['collection', 'finish', 'look'],
    dureco: ['version', 'look', 'collection', 'width', 'length'],
    'wall-panels': ['type', 'wood', 'colour', 'format'],
    'room-divider': ['decor', 'type'],
};

const general = (p: Product): Record<string, string> => p.specifications?.general ?? {};
const lower = (v: unknown): string => (typeof v === 'string' ? v.trim().toLowerCase() : '');
// Supplier name wins (the import keeps the raw name); the EN name is the fallback for older docs.
const nameOf = (p: Product): string => lower(general(p)['Product name'] || p.i18n?.en?.name);

const WOODS = ['oak', 'ash', 'beech', 'walnut'];
// Ter Hürne grades are shown in the DIG grade words (founder 2026-12-21), so one grade filter covers both brands.
const GRADE_UNIFY: Record<string, string> = {
    even: 'premium-select',
    balanced: 'select',
    expressive: 'rustic',
    impulsive: 'bold-rustic',
};
const GRADES = ['premium-select', 'select', 'rustic', 'bold-rustic', 'light-rustic', 'natural'];
const SERIES = ['pro', 'comfort', 'perform', 'solid'];
const HARD_FLOOR_COLLECTIONS = ['spc', 'lvt', 'dureco'];

function dimension(p: Product, k: 'length' | 'width' | 'thickness'): number | undefined {
    const n = Number(p.specifications?.dimensions?.[k] ?? p.dimensions?.[k]);
    return Number.isFinite(n) && n > 0 ? n : undefined;
}

function finishOf(p: Product): string | undefined {
    const supplier = lower(general(p)['Surface finish']);
    if (supplier.includes('evo')) return 'lacquered';
    if (supplier.includes('olio')) return 'oiled';
    if (p.collection === 'hybrid-wood') {
        const s = lower(p.series ?? p.surfaceTreatment);
        if (s === 'evo') return 'lacquered';
        if (s === 'olio') return 'oiled';
    }
    return p.finishType; // DIG: unfinished | oiled | lacquered | stained
}

function valueOf(p: Product, key: FilterKey): string | undefined {
    const g = general(p);
    switch (key) {
        case 'origin':
            return resolveOrigin(p);
        case 'wood': {
            // Decor wall panels are prints, not wood: only the veneer (SilentDesign) panels carry a species.
            if (p.collection === 'wall-panels' && p.productLine !== 'silentdesign') return undefined;
            const w = p.woodSpecies ?? nameOf(p).split(/\s+/)[0];
            return WOODS.includes(w) ? w : undefined;
        }
        case 'finish':
            return finishOf(p);
        case 'grade': {
            const raw = lower(g.Grade) || lower(p.woodGrade) || lower(p.specifications?.appearance?.gradeCode);
            const grade = GRADE_UNIFY[raw] ?? raw;
            return GRADES.includes(grade) ? grade : undefined;
        }
        case 'system':
            // Tongue & groove is glued too, so both glue values share one word for the buyer.
            return p.installationSystem === 'click'
                ? 'click'
                : p.installationSystem === 'glue' || p.installationSystem === 'glue-down'
                  ? 'glue'
                  : undefined;
        case 'thickness': {
            const n = dimension(p, 'thickness');
            return n === undefined ? undefined : String(n);
        }
        case 'length': {
            const n = dimension(p, 'length');
            if (n === undefined) return undefined;
            // Parquet planks are 1-2 m+; resilient floors have many sizes between 1.2 and 1.9 m, so they split finer.
            if (HARD_FLOOR_COLLECTIONS.includes(p.collection)) {
                return n < 1000 ? 'lt1000' : n < 1400 ? '1000-1399' : n < 2000 ? '1400-1999' : 'gte2000';
            }
            return n < 1000 ? 'lt1000' : n < 2000 ? '1000-1999' : 'gte2000';
        }
        case 'width': {
            const n = dimension(p, 'width');
            if (n === undefined) return undefined;
            // Resilient floors: 145-253 mm planks and 330-610 mm tiles. Parquet bands do not fit this data.
            if (HARD_FLOOR_COLLECTIONS.includes(p.collection)) {
                return n < 200 ? 'lt200' : n < 240 ? '200-239' : n < 300 ? '240-299' : 'gte300';
            }
            return n < 150 ? 'lt150' : n < 200 ? '150-199' : 'gte200';
        }
        case 'brand':
            return lower(p.productLine).startsWith('soya') ? 'soya' : lower(p.productLine) === 'avatara' ? 'avatara' : undefined;
        case 'series': {
            const s = lower(p.series);
            return SERIES.includes(s) ? s : undefined;
        }
        case 'look': {
            if (p.collection === 'spc' || p.collection === 'lvt') return p.pattern;
            if (p.collection === 'hybrid-wood') return p.specifications?.appearance?.colorCode;
            if (p.collection === 'dureco') {
                return lower(g.Collection).includes('stone') || p.pattern === 'tile' ? 'stone' : 'wood';
            }
            return undefined;
        }
        case 'collection': {
            if (p.collection === 'hybrid-wood') {
                const pat = String(p.pattern);
                return pat.startsWith('classic')
                    ? 'classic'
                    : pat.startsWith('nobless')
                      ? 'noblesse'
                      : pat.startsWith('herringbone')
                        ? 'herringbone'
                        : undefined;
            }
            const c = lower(g.Collection).replace(/\s+/g, '-');
            return ['classic-edition', 'grand-edition', 'stone-edition'].includes(c) ? c : undefined;
        }
        case 'version': {
            const s = lower(p.series);
            return s === 'strong' || s === 'silent' ? s : undefined;
        }
        case 'type': {
            if (p.collection === 'wall-panels') {
                return ({ silentdesign: 'acoustic', uniquedesign: 'decor', livingwall: 'livingwall' } as Record<string, string>)[
                    lower(p.productLine)
                ];
            }
            const d = lower(g.Design);
            return d === 'oval slat'
                ? 'oval'
                : d === 'square slat'
                  ? 'square'
                  : d.startsWith('mounting')
                    ? 'profile'
                    : d.startsWith('connection')
                      ? 'set'
                      : undefined;
        }
        case 'colour': {
            if (p.productLine !== 'silentdesign') return undefined;
            return lower(g['Surface-Colour name']) || undefined;
        }
        case 'format': {
            if (p.productLine !== 'silentdesign') return undefined;
            const d = lower(g.Design);
            return d === 'panel' ? 'panel' : d === 'long panel' ? 'long-panel' : d === 'square' ? 'square' : undefined;
        }
        case 'decor': {
            const n = nameOf(p);
            return n.startsWith('oak new york') ? 'oak-new-york' : n.startsWith('uni white') ? 'uni-white' : n.startsWith('uni black') ? 'uni-black' : undefined;
        }
    }
}

export function productFilterValues(p: Product, key: FilterKey): string[] {
    const v = valueOf(p, key);
    return v ? [v] : [];
}

export function filterCategoryOf(collection: string): FilterCategory {
    return collection === 'oak' ? 'parquet' : (collection as FilterCategory);
}

/**
 * The two-slot row under the product name (same layout for every category).
 * DIG parquet keeps its own grade + construction words; everything else reuses the filter values,
 * so the card says exactly what the filters say. A slot can hold several parts (series: "Sōya Pro").
 */
export function productInfoRow(p: Product): InfoPart[][] {
    const part = (key: FilterKey): InfoPart[] => productFilterValues(p, key).map((code) => ({ key, code }));
    const category = filterCategoryOf(p.collection);
    let slots: InfoPart[][];

    if (category === 'parquet') {
        const dig = p.specifications?.appearance?.gradeCode || p.constructionType;
        slots = dig
            ? [
                  p.specifications?.appearance?.gradeCode ? [{ key: 'name', code: p.specifications.appearance.gradeCode }] : [],
                  p.constructionType ? [{ key: 'name', code: p.constructionType }] : [],
              ]
            : [
                  // Same long grade words as DIG ('name' parts = collections.names.*).
                  productFilterValues(p, 'grade').map((code) => ({ key: 'name' as const, code: `grade-${code}` })),
                  // Ter Hürne 14 mm parquet is three-layer; other thicknesses are not confirmed, so show the thickness.
                  productFilterValues(p, 'thickness').includes('14') ? [{ key: 'name' as const, code: 'engineered' }] : part('thickness'),
              ];
    } else if (category === 'spc' || category === 'lvt') {
        slots = [[...part('brand'), ...part('series')], part('system')];
    } else if (category === 'dureco') {
        slots = [part('version'), part('look')];
    } else if (category === 'wall-panels') {
        slots = [part('type'), part('format')];
    } else if (category === 'room-divider') {
        slots = [part('type')];
    } else if (category === 'hybrid-wood') {
        slots = [part('collection'), part('finish')];
    } else {
        slots = [];
    }
    return slots.filter((s) => s.length > 0);
}

/** Message path (+ values) for one info part. 'name' parts are the old DIG words. */
export function describeInfoPart(
    collection: string,
    part: InfoPart,
    locale: string
): { path: string; values?: Record<string, string> } {
    if (part.key === 'name') return { path: `collections.names.${part.code}` };
    return describeFilterValue(filterCategoryOf(collection), part.key as FilterKey, part.code, locale);
}

/** Strips descriptions, SEO and raw specs: this list is sent to the browser, so it must stay small. */
export function toCardProduct(p: Product): CardProduct {
    return {
        sku: p.sku,
        slug: p.slug,
        collection: p.collection,
        pattern: p.pattern,
        images: p.images,
        displayImages: p.displayImages,
        imageAlt: p.imageAlt,
        price: p.price,
        priceUnit: p.priceUnit,
        constructionType: p.constructionType,
        origin: resolveOrigin(p),
        productLine: p.productLine,
        series: p.series,
        i18n: {
            bg: { name: p.i18n.bg.name },
            en: { name: p.i18n.en.name },
        },
        infoRow: productInfoRow(p),
        specifications: {
            appearance: { gradeCode: p.specifications?.appearance?.gradeCode },
            dimensions: p.specifications?.dimensions,
        },
    };
}

export function buildFilterItems(products: Product[], category: FilterCategory): FilterItem[] {
    const keys = CATEGORY_FILTERS[category];
    return products.map((product) => {
        const values: FilterValues = {};
        for (const key of keys) values[key] = productFilterValues(product, key);
        return { product: toCardProduct(product), values };
    });
}

/** OR inside one filter, AND across filters. */
export function matchesFilters(values: FilterValues, selected: FilterSelection): boolean {
    return (Object.entries(selected) as [FilterKey, string[]][]).every(
        ([key, codes]) => codes.length === 0 || (values[key] ?? []).some((v) => codes.includes(v))
    );
}

// Fixed order where the values have a natural one. Everything else: most products first.
const VALUE_ORDER: Partial<Record<FilterKey, string[]>> = {
    origin: ['de', 'nl'],
    finish: ['lacquered', 'oiled', 'unfinished', 'stained'],
    grade: ['premium-select', 'select', 'rustic', 'bold-rustic', 'light-rustic', 'natural'],
    system: ['click', 'glue'],
    length: ['lt1000', '1000-1399', '1000-1999', '1400-1999', 'gte2000'],
    width: ['lt150', '150-199', 'gte200', 'lt200', '200-239', '240-299', 'gte300'],
    series: SERIES,
    version: ['strong', 'silent'],
    look: ['plank', 'tile', 'herringbone', 'chevron', 'wood', 'stone'],
};

function sortCodes(key: FilterKey, totals: Map<string, number>): string[] {
    const codes = [...totals.keys()];
    const fixed = VALUE_ORDER[key];
    if (key === 'thickness') return codes.sort((a, b) => Number(a) - Number(b));
    return codes.sort((a, b) => {
        if (fixed) {
            const ia = fixed.indexOf(a);
            const ib = fixed.indexOf(b);
            if (ia !== ib) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
        }
        return (totals.get(b) ?? 0) - (totals.get(a) ?? 0) || a.localeCompare(b);
    });
}

/**
 * Option list comes from ALL items (so it never jumps while the buyer clicks).
 * Counts come from the items that still match the OTHER active filters, so a "0" is a real dead end.
 * A facet is `visible` only with at least `minValues` different values: one value filters nothing.
 */
export function buildFacets(
    items: FilterItem[],
    keys: readonly FilterKey[],
    selected: FilterSelection = {},
    minValues = 2
): Facet[] {
    return keys.map((key) => {
        const totals = new Map<string, number>();
        for (const it of items) for (const v of it.values[key] ?? []) totals.set(v, (totals.get(v) ?? 0) + 1);

        const others = { ...selected };
        delete others[key];
        const live = new Map<string, number>();
        for (const it of items) {
            if (!matchesFilters(it.values, others)) continue;
            for (const v of it.values[key] ?? []) live.set(v, (live.get(v) ?? 0) + 1);
        }

        return {
            key,
            options: sortCodes(key, totals).map((code) => ({ code, count: live.get(code) ?? 0 })),
            visible: totals.size >= minValues,
        };
    });
}

/** Unknown filter names and unknown values in the URL are dropped, so a stale link never breaks the page. */
export function parseFilterQuery(params: { get(name: string): string | null }, facets: Facet[]): FilterSelection {
    const selected: FilterSelection = {};
    for (const facet of facets) {
        const raw = params.get(facet.key);
        if (!raw) continue;
        const known = new Set(facet.options.map((o) => o.code));
        const codes = raw.split(',').filter((c) => known.has(c));
        if (codes.length) selected[facet.key] = codes;
    }
    return selected;
}

export function toFilterQuery(selected: FilterSelection): string {
    return (Object.entries(selected) as [FilterKey, string[]][])
        .filter(([, codes]) => codes.length > 0)
        .map(([key, codes]) => `${key}=${codes.map(encodeURIComponent).join(',')}`)
        .join('&');
}

export function filterLabelPath(key: FilterKey): string {
    return `filters.labels.${key}`;
}

/** Where the word for a value lives in messages. Reuses existing labels (patterns, colours) instead of copying them. */
export function describeFilterValue(
    category: FilterCategory,
    key: FilterKey,
    code: string,
    locale: string
): { path: string; values?: Record<string, string> } {
    if (key === 'thickness') {
        return { path: 'filters.mm', values: { value: locale === 'bg' ? code.replace('.', ',') : code } };
    }
    if (key === 'look') {
        if (category === 'spc' || category === 'lvt') return { path: `patterns.${code}` };
        if (category === 'hybrid-wood') return { path: `products.specValues.appearance.color.${code}` };
    }
    return { path: `filters.values.${key}.${code}` };
}
