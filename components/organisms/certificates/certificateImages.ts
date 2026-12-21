import { productTechnologies, type CertOrTechId } from '@/lib/products/certificates';
import { closeUpImageName } from '@/lib/products/showcase';
import { getStorageUrl } from '@/lib/utils/getStorageUrl';
import type { Product } from '@/types/products';

/**
 * One place for the picture of each id (like certificateIcons.tsx for icons).
 * Today: a close-up of one of OUR product photos. Ter Hürne's own logos and icons are not allowed without written consent.
 * When that consent exists, replace an entry's source here (for example a fixed file in /public); the page does not change.
 */
const SURFACE_PHOTO_IDS: readonly CertOrTechId[] = [
    'nature-protec-evo',
    'nature-protec-olio',
    'multisense-protec',
    'corundum-surface',
];

export interface CertificateImage {
    src: string;
    alt: string;
}

/** Picture for an id, or null when this id shows none. Prefers a detail shot over the flat plan view. */
export function certificateImage(id: CertOrTechId, products: Product[], locale: string): CertificateImage | null {
    if (!SURFACE_PHOTO_IDS.includes(id)) return null;

    const withId = products.filter((p) => (productTechnologies(p) as string[]).includes(id));
    const product =
        withId.find((p) => p.images.some((f) => /_OF-Detail_/.test(f))) ??
        withId.find((p) => closeUpImageName(p) !== undefined);
    const name = product ? closeUpImageName(product) : undefined;
    if (!product || !name) return null;

    return {
        src: getStorageUrl(product.collection, product.pattern, product.sku, name).full,
        alt: product.i18n[locale as 'bg' | 'en']?.name ?? product.i18n.en.name,
    };
}
