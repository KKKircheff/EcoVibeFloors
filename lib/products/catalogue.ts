/**
 * Closed list of the Ter Hürne catalogue categories and the patterns each really has.
 * Pure on purpose (no Firebase import) so routes, sitemap and checks can share it.
 * Validation is per collection, so /oak/tile and /hybrid-wood/panel stay 404.
 */
export const CATALOGUE_PATTERNS = {
    spc: ['plank', 'tile', 'herringbone', 'chevron'],
    lvt: ['plank', 'tile', 'herringbone', 'chevron'],
    dureco: ['plank', 'tile'],
    'wall-panels': ['panel', 'accessory'],
    'room-divider': ['slat', 'accessory'],
} as const;

export type CatalogueCollection = keyof typeof CATALOGUE_PATTERNS;

export const CATALOGUE_COLLECTIONS = Object.keys(CATALOGUE_PATTERNS) as CatalogueCollection[];

export function isCatalogueCollection(collection: string): collection is CatalogueCollection {
    return Object.prototype.hasOwnProperty.call(CATALOGUE_PATTERNS, collection);
}

export function isCataloguePattern(collection: string, pattern: string): boolean {
    return isCatalogueCollection(collection) && (CATALOGUE_PATTERNS[collection] as readonly string[]).includes(pattern);
}

// /parquet is one public category for DIG oak and Ter Hürne parquet. It has its own static route folder,
// so it is NOT part of CATALOGUE_PATTERNS (that would make the shared [collection] route emit a clashing /parquet).
export const PARQUET_PATTERNS = ['plank', 'herringbone', 'chevron'] as const;

export function isParquetPattern(pattern: string): boolean {
    return (PARQUET_PATTERNS as readonly string[]).includes(pattern);
}

// DIG docs still say collection 'oak' until scripts/ter-hurne/move-oak-to-parquet.ts has run with --write.
// Reading both keeps the live site right before and after the move. Remove 'oak' after the move.
export const PARQUET_SOURCE_COLLECTIONS = ['oak', 'parquet'] as const;

export function isParquetSource(collection: string): boolean {
    return (PARQUET_SOURCE_COLLECTIONS as readonly string[]).includes(collection);
}

/** The public URL folder of a product's collection: old 'oak' docs live under /parquet. */
export function toRouteCollection(collection: string): string {
    return collection === 'oak' ? 'parquet' : collection;
}
