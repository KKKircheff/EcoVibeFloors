/**
 * Which "also available as" buttons a product page shows. Pure on purpose (no Firebase, no React),
 * so the page and the read-only check script run the same rules.
 *
 * One row only (founder decision): somebody on a chevron page looks for chevron, so LVT/SPC show the
 * other series in the SAME shape and never offer other shapes.
 */
import { toRouteCollection } from '@/lib/products/catalogue';
import type { Product } from '@/types/products';

export type Translate = (key: string, values?: Record<string, string | number>) => string;

export type VariantOption = {
    label: string;
    detail?: string;
    /** Missing on the current product: it is a box, not a link. */
    href?: string;
    current: boolean;
};

const SERIES_ORDER = ['pro', 'comfort', 'perform', 'solid'] as const;
type SeriesId = (typeof SERIES_ORDER)[number];

const isKnownSeries = (s: string | undefined): s is SeriesId => (SERIES_ORDER as readonly string[]).includes(s ?? '');
const isFloorCollection = (c: string) => c === 'lvt' || c === 'spc';

const hrefOf = (p: Product) => `/${toRouteCollection(p.collection)}/${p.pattern}/${p.slug}`;
const dimsOf = (p: Product) => p.specifications?.dimensions ?? p.dimensions;

// Bulgarian writes the decimal comma ("2,5 мм").
const num = (value: string | number, locale: string) => (locale === 'bg' ? String(value).replace('.', ',') : String(value));

function sizeLabel(p: Product, t: Translate): string {
    const d = dimsOf(p);
    const parts = [d?.length, d?.width].filter(Boolean);
    return parts.length ? `${parts.join(' × ')} ${t('products.units.mm')}` : '';
}

function installWord(p: Product, t: Translate): string {
    return t(p.installationSystem === 'click' ? 'products.variants.install.click' : 'products.variants.install.glueDown');
}

function thicknessLabel(p: Product, t: Translate, locale: string): string {
    const th = dimsOf(p)?.thickness;
    return th ? `${num(th, locale)} ${t('products.units.mm')}` : '';
}

function seriesOptions(current: Product, family: Product[], locale: string, t: Translate): VariantOption[] {
    const sameShape = family.filter((p) => isFloorCollection(p.collection) && p.pattern === current.pattern);
    return SERIES_ORDER.flatMap((series) => {
        const isCurrent = series === current.series;
        const p = isCurrent ? current : sameShape.find((item) => item.series === series);
        if (!p) return [];
        return {
            label: t(`products.variants.series.${series}`),
            detail: [installWord(p, t), thicknessLabel(p, t, locale)].filter(Boolean).join(' · '),
            href: isCurrent ? undefined : hrefOf(p),
            current: isCurrent,
        };
    });
}

function sizeOptions(current: Product, family: Product[], locale: string, t: Translate): VariantOption[] {
    const area = (p: Product) => Number(dimsOf(p)?.length ?? 0) * Number(dimsOf(p)?.width ?? 0);
    const items = [...family].sort((a, b) => area(a) - area(b) || a.slug.localeCompare(b.slug));
    const variants = items.map((p) => p.i18n[locale as 'bg' | 'en']?.variant ?? '');
    const sizes = items.map((p) => sizeLabel(p, t));
    const allDiffer = (list: string[]) => list.every(Boolean) && new Set(list).size === list.length;
    const variantsDiffer = allDiffer(variants);
    const sizesDiffer = allDiffer(sizes);

    // Label = what really differs. The size goes on a second line only when it also tells them apart.
    return items.map((p, i) => ({
        label: variantsDiffer ? variants[i] : sizesDiffer ? sizes[i] : `${variants[i]} ${sizes[i]}`.trim(),
        detail: variantsDiffer && sizesDiffer ? sizes[i] : undefined,
        href: p.slug === current.slug ? undefined : hrefOf(p),
        current: p.slug === current.slug,
    }));
}

/** `family` holds every public product of the design, the current one included. */
export function buildVariantOptions(current: Product, family: Product[], locale: string, t: Translate): VariantOption[] {
    const options =
        isFloorCollection(current.collection) && isKnownSeries(current.series)
            ? seriesOptions(current, family, locale, t)
            : sizeOptions(current, family, locale, t);
    // One button alone is no choice.
    return options.length > 1 ? options : [];
}
