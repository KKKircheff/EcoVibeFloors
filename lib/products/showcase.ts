import type { Product } from '@/types/products';

/** Ter Hürne file names carry the image type: "_Milieu-" is a room photo. */
export function roomImageIndex(p: Pick<Product, 'images'>): number {
    return p.images.findIndex((f) => /_Milieu-/.test(f));
}

/**
 * Lower rank = picked first for mood pictures. Acoustic wall panels lead them (founder 2026-12-21):
 * they are the product people come for. Product lists have their own order (listOrder.ts).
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

/** The product's close view: its first display image, else the first image. */
export function closeViewName(p: Pick<Product, 'images' | 'displayImages'>): string | undefined {
    return p.images[p.displayImages?.[0] ?? 0] ?? p.images[0];
}

/** File names for a mood card: main = room photo (if any), hover = close view. */
export function showcaseImageNames(p: Pick<Product, 'images' | 'displayImages'>): {
    mainName?: string;
    hoverName?: string;
    roomName?: string;
} {
    const room = roomImageIndex(p);
    const roomName = room >= 0 ? p.images[room] : undefined;
    const closeName = closeViewName(p);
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

export interface ShowcasePhoto<T> {
    product: T;
    name: string;
}

/**
 * Three photos for a big group block on the home page: large = room photo of the lead product,
 * small1 = a room photo of another product (else its close view), small2 = close-up of the lead.
 */
export function groupShowcasePhotos<T extends ShowcaseCandidate & Pick<Product, 'sku'>>(
    products: T[]
): { large: ShowcasePhoto<T>; small1: ShowcasePhoto<T>; small2: ShowcasePhoto<T> } | undefined {
    const lead = pickShowcaseProduct(products);
    if (!lead) return undefined;

    const leadNames = showcaseImageNames(lead);
    const largeName = leadNames.roomName ?? leadNames.mainName;
    const closeName = closeViewName(lead);
    if (!largeName || !closeName) return undefined;

    // Same order as pickShowcaseProduct, so the "next" product is the next-best one.
    const others = [...products]
        .sort(
            (a, b) =>
                showcaseRank(a) - showcaseRank(b) ||
                Number(roomImageIndex(b) >= 0) - Number(roomImageIndex(a) >= 0)
        )
        .filter((p) => p.sku !== lead.sku);
    const other = others.find((p) => roomImageIndex(p) >= 0) ?? others[0];

    let small1: ShowcasePhoto<T> | undefined;
    if (other) {
        const name = showcaseImageNames(other).roomName ?? closeViewName(other);
        if (name) small1 = { product: other, name };
    }
    small1 ??= { product: lead, name: leadNames.hoverName ?? closeName };

    return {
        large: { product: lead, name: largeName },
        small1,
        small2: { product: lead, name: closeName },
    };
}
