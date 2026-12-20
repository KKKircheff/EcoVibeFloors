import type { ProductOrigin } from '@/types/products';

/**
 * One rule for "where is this made", shared by the origin filter and the origin sticker.
 * Why a fallback: only the Ter Hürne import sets `origin`; DIG oak carries it only as a country name.
 */
export function resolveOrigin(p: {
    origin?: ProductOrigin;
    specifications?: { certifications?: { countryCode?: string } };
}): ProductOrigin | undefined {
    if (p.origin) return p.origin;
    const c = p.specifications?.certifications?.countryCode?.trim().toLowerCase();
    return c === 'netherlands' ? 'nl' : c === 'germany' ? 'de' : undefined;
}
