import type { Product } from '@/types/products';

/** Ter Hürne file names carry the image type: "_Milieu-" is a room photo. */
export function roomImageIndex(p: Pick<Product, 'images'>): number {
    return p.images.findIndex((f) => /_Milieu-/.test(f));
}

/**
 * Lower rank = shown first. Acoustic wall panels lead the wall-panel pages (founder 2026-12-21):
 * they are the product people come for; decor panels and accessories follow.
 */
export function showcaseRank(p: Pick<Product, 'collection' | 'productLine'>): number {
    if (p.collection !== 'wall-panels') return 0;
    return p.productLine === 'silentdesign' ? 0 : 1;
}
