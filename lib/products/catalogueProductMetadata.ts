import type { Metadata } from 'next';
import type { Product } from '@/types/products';
import { getStorageUrl, shareImageUrl } from '@/lib/utils/getStorageUrl';

/**
 * SEO metadata of a Ter Hürne product page. Shared by the [collection] route (spc, lvt ...) and /parquet,
 * so both build title, canonical, hreflang and OG image the same way.
 * `path` is the public path without locale, e.g. /parquet/plank/some-slug.
 */
export function buildCatalogueProductMetadata(product: Product, locale: string, path: string): Metadata {
    const content = product.i18n[locale as 'bg' | 'en'];
    const canonical = `https://ecovibefloors.com/${locale}${path}`;
    const keywords = Array.isArray(content.seo?.keywords)
        ? content.seo.keywords.join(', ')
        : content.seo?.keywords;

    const ogImageIndex = product.displayImages?.[1] ?? product.displayImages?.[0] ?? 0;
    const ogImage = product.images[ogImageIndex] ?? product.images[0];
    const ogImageUrl = ogImage
        ? shareImageUrl(getStorageUrl(product.collection, product.pattern, product.sku, ogImage).full)
        : undefined;

    const title = content.seo?.title || content.name;
    const description = content.seo?.description || content.description;

    return {
        title,
        description,
        ...(keywords ? { keywords } : {}),
        alternates: {
            canonical,
            languages: {
                bg: `https://ecovibefloors.com/bg${path}`,
                en: `https://ecovibefloors.com/en${path}`,
                'x-default': `https://ecovibefloors.com/bg${path}`,
            },
        },
        openGraph: {
            title,
            description,
            type: 'website',
            url: canonical,
            siteName: 'EcoVibeFloors',
            locale: locale === 'bg' ? 'bg_BG' : 'en_US',
            ...(ogImageUrl ? { images: [{ url: ogImageUrl, width: 1200, height: 630, alt: content.name }] } : {}),
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
        },
    };
}
