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

type ShowcaseCandidate = Pick<Product, 'collection' | 'productLine' | 'images' | 'displayImages'>;

/** Best product for a mood picture: lead product line first, then one that has a room photo. */
export function pickShowcaseProduct<T extends ShowcaseCandidate>(products: T[]): T | undefined {
    return [...products].sort(
        (a, b) =>
            showcaseRank(a) - showcaseRank(b) ||
            Number(roomImageIndex(b) >= 0) - Number(roomImageIndex(a) >= 0)
    )[0];
}

/** File names for a mood card: main = room photo (if any), hover = close view. */
export function showcaseImageNames(p: Pick<Product, 'images' | 'displayImages'>): {
    mainName?: string;
    hoverName?: string;
    roomName?: string;
} {
    const room = roomImageIndex(p);
    const roomName = room >= 0 ? p.images[room] : undefined;
    const closeName = p.images[p.displayImages?.[0] ?? 0] ?? p.images[0];
    const mainName = roomName ?? closeName;
    const hoverName = roomName ? closeName : (p.images[p.displayImages?.[1] ?? 1] ?? mainName);
    return { mainName, hoverName, roomName };
}

/** A close-up of the surface: detail shot first, else the flat plan view. Undefined when the product has neither. */
export function closeUpImageName(p: Pick<Product, 'images'>): string | undefined {
    return (
        p.images.find((f) => /_OF-Detail_/.test(f)) ??
        p.images.find((f) => /_OF-Plan_/.test(f))
    );
}
