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
