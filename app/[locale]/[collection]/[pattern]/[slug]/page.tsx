import 'server-only';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import { CatalogueProductDetail } from '@/components/organisms/product-detail/CatalogueProductDetail';
import { routing } from '@/i18n/routing';
import { getAllProducts, getProductBySlug } from '@/lib/firebase/admin-products';
import { isCatalogueCollection, isCataloguePattern } from '@/lib/products/catalogue';
import { buildCatalogueProductMetadata } from '@/lib/products/catalogueProductMetadata';

export const dynamicParams = true;

interface ProductPageProps {
    params: Promise<{ locale: string; collection: string; pattern: string; slug: string }>;
}

export async function generateStaticParams() {
    const products = await getAllProducts();
    return products
        .filter((p) => isCataloguePattern(p.collection, p.pattern))
        .flatMap((p) =>
            routing.locales.map((locale) => ({
                locale,
                collection: p.collection,
                pattern: p.pattern,
                slug: p.slug,
            }))
        );
}

// The URL must match the product's own collection and pattern, so one product has one URL only.
async function loadProduct(collection: string, pattern: string, slug: string) {
    if (!isCatalogueCollection(collection) || !isCataloguePattern(collection, pattern)) return null;
    const product = await getProductBySlug(slug);
    if (!product || product.collection !== collection || product.pattern !== pattern) return null;
    return product;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { locale, collection, pattern, slug } = await params;
    const product = await loadProduct(collection, pattern, slug);
    if (!product) return {};
    return buildCatalogueProductMetadata(product, locale, `/${collection}/${pattern}/${slug}`);
}

export default async function CatalogueProductPage({ params }: ProductPageProps) {
    const { locale, collection, pattern, slug } = await params;
    setRequestLocale(locale);

    const product = await loadProduct(collection, pattern, slug);
    if (!product) notFound();

    return (
        <CatalogueProductDetail
            product={product}
            locale={locale}
            routeCollection={collection}
            pattern={pattern}
            slug={slug}
        />
    );
}
