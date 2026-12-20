import type { Product } from '@/types/products';

/** Name + variant, so two products with the same short name stay distinguishable (alt, basket, links). */
export function nameWithVariant(content: { name: string; variant?: string }): string {
    return content.variant ? `${content.name} – ${content.variant}` : content.name;
}

const SERIES = ['pro', 'comfort', 'perform', 'solid'];

/**
 * "Sōya Perform" / "Avatara Pro": product line + series, same labels as the filters.
 * Only parts that exist are returned. `t` is the 'filters.values' translator.
 */
export function seriesLabel(
    product: Pick<Product, 'productLine' | 'series'>,
    t: (key: string) => string
): string {
    const line = (product.productLine ?? '').toLowerCase();
    const brandKey = line.startsWith('soya') ? 'soya' : line === 'avatara' ? 'avatara' : '';
    const series = (product.series ?? '').toLowerCase();
    const seriesKey = SERIES.includes(series) ? series : '';
    return [brandKey && t(`brand.${brandKey}`), seriesKey && t(`series.${seriesKey}`)]
        .filter(Boolean)
        .join(' ');
}

/** The small line under the name: "{variant} · {series label}", empty when both are empty. */
export function subtitleLine(variant: string | undefined, label: string): string {
    return [variant, label].filter(Boolean).join(' · ');
}
