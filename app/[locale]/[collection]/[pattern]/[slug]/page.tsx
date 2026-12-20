import 'server-only';
import { notFound } from 'next/navigation';
import { Stack, Typography, Grid, Divider } from '@mui/material';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Footer from '@/components/organisms/footer/Footer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import ProductImageGallery from '@/components/organisms/product-detail/ProductImageGallery';
import ProductActions from '@/components/organisms/product-detail/ProductActions';
import { ProductSpecs } from '@/components/organisms/product-sections/ProductSpecs';
import { AuthenticatedPrice } from '@/components/molecules/price/AuthenticatedPrice';
import { ProductJsonLd } from '@/components/atoms/seo/ProductJsonLd';
import { getPriceUnit } from '@/types/products';
import { routing } from '@/i18n/routing';
import { getStorageUrl } from '@/lib/utils/getStorageUrl';
import { getAllProducts, getProductBySlug } from '@/lib/firebase/admin-products';
import { isCatalogueCollection, isCataloguePattern } from '@/lib/products/catalogue';
import { buildSpecCategories } from './specCategories';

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

    const content = product.i18n[locale as 'bg' | 'en'];
    const path = `/${collection}/${pattern}/${slug}`;
    const canonical = `https://ecovibefloors.com/${locale}${path}`;
    const keywords = Array.isArray(content.seo?.keywords)
        ? content.seo.keywords.join(', ')
        : content.seo?.keywords;

    const ogImageIndex = product.displayImages?.[1] ?? product.displayImages?.[0] ?? 0;
    const ogImage = product.images[ogImageIndex] ?? product.images[0];
    const ogImageUrl = ogImage
        ? getStorageUrl(product.collection, product.pattern, product.sku, ogImage).full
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

export default async function CatalogueProductPage({ params }: ProductPageProps) {
    const { locale, collection, pattern, slug } = await params;
    setRequestLocale(locale);

    const product = await loadProduct(collection, pattern, slug);
    if (!product || !isCatalogueCollection(collection)) notFound();

    const tPatterns = await getTranslations('patterns');
    const tProducts = await getTranslations('products');
    const tBreadcrumb = await getTranslations('breadcrumb');
    const tNames = await getTranslations('collections.names');

    const content = product.i18n[locale as 'bg' | 'en'];
    const patternName = tPatterns(pattern as 'plank');

    const breadcrumbItems = [
        { label: tBreadcrumb('home'), href: '/' },
        { label: tBreadcrumb('collections'), href: '/collections' },
        { label: tNames(collection), href: `/${collection}` },
        { label: patternName, href: `/${collection}/${pattern}` },
        { label: content.name },
    ];

    const imageUrls = product.images.map(
        (image) => getStorageUrl(product.collection, product.pattern, product.sku, image).full
    );

    const specCategories = buildSpecCategories(product, (key) => tProducts(key as 'price'));
    const canonicalUrl = `https://ecovibefloors.com/${locale}/${collection}/${pattern}/${slug}`;

    const dim = product.specifications?.dimensions ?? product.dimensions;
    const dimensionLines = [
        dim?.length ? { label: tProducts('length'), value: dim.length } : null,
        dim?.width ? { label: tProducts('width'), value: dim.width } : null,
        dim?.thickness ? { label: tProducts('thickness'), value: dim.thickness } : null,
    ].filter((line): line is { label: string; value: string | number } => line !== null);

    return (
        <Stack>
            {/* No offer block: the price may show only through AuthenticatedPrice. */}
            <ProductJsonLd
                name={content.name}
                description={content.description || content.seo?.description || content.name}
                sku={product.sku}
                gtin={product.gtin}
                imageUrl={imageUrls[0]}
                url={canonicalUrl}
                brand="Ter Hürne"
                includeOffer={false}
            />

            <PageLayoutContainer bgcolor="background.paper" py={{ xs: 4, md: 8 }}>
                <Breadcrumb items={breadcrumbItems} />
                <Grid container spacing={{ xs: 4, md: 12 }}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <ProductImageGallery images={imageUrls} productName={content.name} />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={3}>
                            <Stack
                                direction={{ xs: 'column', sm: 'row' }}
                                spacing={{ xs: 1, sm: 2 }}
                                alignItems={{ xs: 'flex-start', sm: 'baseline' }}
                                justifyContent="space-between"
                            >
                                <Typography variant="h3" component="h1" color="text.primary">
                                    {content.name}
                                </Typography>
                                <AuthenticatedPrice
                                    price={product.price}
                                    unit={getPriceUnit(product)}
                                    variant="h5"
                                    color="primary.main"
                                    fontWeight={600}
                                />
                            </Stack>

                            {dimensionLines.length > 0 && (
                                <>
                                    <Divider />
                                    <Stack spacing={0.5}>
                                        {dimensionLines.map((line) => (
                                            <Typography key={line.label} variant="body1" color="info.400">
                                                <strong>{line.label}:</strong> {line.value} {tProducts('units.mm')}
                                            </Typography>
                                        ))}
                                    </Stack>
                                </>
                            )}

                            {content.description && (
                                <>
                                    <Divider />
                                    <Typography variant="body1" color="info.400">
                                        {content.description}
                                    </Typography>
                                </>
                            )}

                            <ProductActions
                                product={{
                                    sku: product.sku,
                                    productName: content.name,
                                    collection: product.collection,
                                    pattern: product.pattern,
                                    price: product.price,
                                    imageUrl: imageUrls[0],
                                }}
                                addToBasketText={tProducts('addToBasket')}
                                removeFromBasketText={tProducts('removeFromBasket')}
                                orderSamplesText={tProducts('orderSamples')}
                            />

                            {content.features && content.features.length > 0 && (
                                <>
                                    <Divider />
                                    <Stack spacing={2}>
                                        <Typography variant="h6" fontWeight={500}>
                                            {tProducts('keyFeatures')}
                                        </Typography>
                                        <Stack spacing={1}>
                                            {content.features.slice(0, 5).map((feature, index) => (
                                                <Typography key={index} variant="body1" color="info.400">
                                                    • {feature}
                                                </Typography>
                                            ))}
                                        </Stack>
                                    </Stack>
                                </>
                            )}
                        </Stack>
                    </Grid>
                </Grid>
            </PageLayoutContainer>

            {specCategories.length > 0 && (
                <PageLayoutContainer bgcolor="background.default" py={{ xs: 3, md: 6 }}>
                    <ProductSpecs translationKey="products" specCategories={specCategories} />
                </PageLayoutContainer>
            )}

            <PageLayoutContainer pt={10} bgcolor="info.800">
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}
