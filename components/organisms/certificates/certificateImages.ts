import 'server-only';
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

const MAX_CANDIDATES = 4;

export interface CertificateImage {
    src: string;
    alt: string;
}

// A listed file can be missing in Storage. One cheap HEAD per candidate, cached a day, so no card ever shows an empty box.
async function fileExists(url: string): Promise<boolean> {
    try {
        const res = await fetch(url, { method: 'HEAD', next: { revalidate: 86400 } });
        return res.ok;
    } catch {
        return false;
    }
}

/** Picture for an id, or null when this id shows none. Prefers a detail shot over the flat plan view. */
export async function certificateImage(
    id: CertOrTechId,
    products: Product[],
    locale: string
): Promise<CertificateImage | null> {
    if (!SURFACE_PHOTO_IDS.includes(id)) return null;

    const withId = products.filter((p) => (productTechnologies(p) as string[]).includes(id));
    const hasDetail = (p: Product) => p.images.some((f) => /_OF-Detail_/.test(f));
    const candidates = [...withId.filter(hasDetail), ...withId.filter((p) => !hasDetail(p))].slice(0, MAX_CANDIDATES);

    for (const product of candidates) {
        const name = closeUpImageName(product);
        if (!name) continue;
        const src = getStorageUrl(product.collection, product.pattern, product.sku, name).full;
        if (await fileExists(src)) {
            return { src, alt: product.i18n[locale as 'bg' | 'en']?.name ?? product.i18n.en.name };
        }
    }
    return null;
}
