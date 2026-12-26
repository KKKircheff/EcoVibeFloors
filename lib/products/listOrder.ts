import type { Product } from '@/types/products';

// No price (missing or 0) must not look like the cheapest offer, so it sorts after every real price.
function sortPrice(p: Product): number {
    return p.price > 0 ? p.price : Number.MAX_VALUE;
}

/**
 * The one default order of every public product list: floors, panels and slats before accessories,
 * then the cheapest first, then by name in the page language. `price` is the number the card shows.
 */
export function sortForList(products: Product[], locale: string): Product[] {
    const lang = locale as 'bg' | 'en';
    return [...products].sort(
        (a, b) =>
            Number(a.pattern === 'accessory') - Number(b.pattern === 'accessory') ||
            sortPrice(a) - sortPrice(b) ||
            a.i18n[lang].name.localeCompare(b.i18n[lang].name, locale)
    );
}
