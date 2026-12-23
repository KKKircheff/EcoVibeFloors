import 'server-only';
import { notFound } from 'next/navigation';
import { Stack, Typography, Grid, Chip, Divider } from '@mui/material';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Footer from '@/components/organisms/footer/Footer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import ProductImageGallery from '@/components/organisms/product-detail/ProductImageGallery';
import ProductActions from '@/components/organisms/product-detail/ProductActions';
import ProductVariantPicker from '@/components/organisms/product-detail/ProductVariantPicker';
import { ProductSpecs, SpecCategory } from '@/components/organisms/product-sections/ProductSpecs';
import { AuthenticatedPrice } from '@/components/molecules/price/AuthenticatedPrice';
import { ProductJsonLd } from '@/components/atoms/seo/ProductJsonLd';
import OriginBadge from '@/components/atoms/badges/OriginBadge';
import { layerImagePath } from '@/lib/products/layerImage';
import { resolveOrigin } from '@/lib/products/origin';
import { isValidPattern } from '@/types/products';
import { routing } from '@/i18n/routing';
import { Messages } from '@/global';
import { getStorageUrl, shareImageUrl } from '@/lib/utils/getStorageUrl';
import { getAllProducts, getProductBySlug } from '@/lib/firebase/admin-products';
import { productCertificates, productTechnologies } from '@/lib/products/certificates';
import { localizeSpecValue } from '@/lib/products/specValueText';
import { CertLinkedText } from '@/components/atoms/typography/CertLinkedText';
import { CertificatesBlock, visibleCertIds } from '@/components/organisms/certificates/CertificatesBlock';

export const dynamicParams = true;

interface ProductDetailPageProps {
    params: Promise<{
        locale: string;
        pattern: string;
        slug: string;
    }>;
}

export async function generateStaticParams() {
    const products = await getAllProducts();
    const hwProducts = products.filter((p) => p.collection === 'hybrid-wood');

    return hwProducts.flatMap((product) =>
        routing.locales.map((locale) => ({
            locale,
            pattern: product.pattern,
            slug: product.slug,
        }))
    );
}

// Generate metadata for SEO using product data
export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
    const { slug, locale } = await params;

    const product = await getProductBySlug(slug);

    if (!product) {
        return {};
    }

    const localizedContent = product.i18n[locale as keyof typeof product.i18n];

    if (!localizedContent?.seo) {
        return {
            title: localizedContent.name,
            description: localizedContent.description,
        };
    }

    const keywords = Array.isArray(localizedContent.seo.keywords)
        ? localizedContent.seo.keywords.join(', ')
        : localizedContent.seo.keywords;

    // Get OG image from displayImages[1] (hover image) or fallback to first image
    const ogImageIndex = product.displayImages?.[1] ?? product.displayImages?.[0] ?? 0;
    const ogImagePath = product.images[ogImageIndex];
    const ogImageUrl = shareImageUrl(getStorageUrl(product.collection, product.pattern, product.sku, ogImagePath).full);

    // Build canonical URL and hreflang alternates
    const canonicalUrl = `https://ecovibefloors.com/${locale}/hybrid-wood/${product.pattern}/${product.slug}`;

    return {
        title: localizedContent.seo.title,
        description: localizedContent.seo.description,
        keywords,
        alternates: {
            canonical: canonicalUrl,
            languages: {
                'bg':        `https://ecovibefloors.com/bg/hybrid-wood/${product.pattern}/${product.slug}`,
                'en':        `https://ecovibefloors.com/en/hybrid-wood/${product.pattern}/${product.slug}`,
                'x-default': `https://ecovibefloors.com/bg/hybrid-wood/${product.pattern}/${product.slug}`,
            },
        },
        openGraph: {
            title: localizedContent.seo.title,
            description: localizedContent.seo.description,
            type: 'website',
            url: canonicalUrl,
            siteName: 'EcoVibeFloors',
            locale: locale === 'bg' ? 'bg_BG' : 'en_US',
            images: [{
                url: ogImageUrl,
                width: 1200,
                height: 630,
                alt: localizedContent.name,
            }],
        },
        twitter: {
            card: 'summary_large_image',
            title: localizedContent.seo.title,
            description: localizedContent.seo.description,
            images: [ogImageUrl],
        },
    };
}

export default async function HybridWoodProductPage({ params }: ProductDetailPageProps) {
    const { pattern, slug, locale } = await params;

    setRequestLocale(locale);

    if (!isValidPattern(pattern)) {
        notFound();
    }

    const product = await getProductBySlug(slug);

    if (!product || product.pattern !== pattern) {
        notFound();
    }

    const tPatterns = await getTranslations('patterns');
    const tInstallation = await getTranslations('installationSystems');
    const tProducts = await getTranslations('products');
    const tBreadcrumb = await getTranslations('breadcrumb');
    const tNavigation = await getTranslations('navigation');

    const localizedContent = product.i18n[locale as keyof typeof product.i18n];

    const patternKey = product.pattern as keyof Messages['patterns'];
    const installationKey = product.installationSystem as keyof Messages['installationSystems'];

    const patternName = tPatterns(patternKey);
    const installationSystemName = tInstallation(installationKey);

    const breadcrumbItems = [
        { label: tBreadcrumb('home'), href: '/' },
        { label: tBreadcrumb('collections'), href: '/collections' },
        { label: tNavigation('hybridWood'), href: '/hybrid-wood' },
        { label: patternName, href: `/hybrid-wood/${pattern}` },
        { label: localizedContent.name },
    ];

    // Generate image URLs
    const imageUrls = product.images.map((image) =>
        getStorageUrl(product.collection, product.pattern, product.sku, image).full
    );

    const layerSrc = layerImagePath(product, locale);
    const tCertificates = await getTranslations('certificatesPage');

    const specs = product.specifications;
    const dimensions = specs?.dimensions;
    const localizedSpecs = localizedContent.specifications;

    // Build spec categories for ProductSpecs component
    const specCategories: SpecCategory[] = [];

    // Technical specifications
    if (specs?.performance || specs?.installation) {
        const technicalSpecs: { label: string; value: string }[] = [];

        if (dimensions?.thickness) {
            const unit = tProducts('units.mm');
            technicalSpecs.push({
                label: tProducts('thickness'),
                value: `${dimensions.thickness} ${unit}`
            });
        }
        if (specs.performance?.thermalResistance) {
            technicalSpecs.push({
                label: tProducts('thermalResistance'),
                value: specs.performance.thermalResistance
            });
        }
        if (specs.installation?.clickSystem) {
            technicalSpecs.push({
                label: tProducts('clickSystem'),
                value: specs.installation.clickSystem
            });
        }

        if (technicalSpecs.length > 0) {
            specCategories.push({
                titleKey: 'technicalSpecifications',
                specs: technicalSpecs
            });
        }
    }

    // Dimensions
    if (dimensions) {
        const unit = tProducts('units.mm');
        const dimensionSpecs: { label: string; value: string }[] = [];

        if (dimensions.length) {
            dimensionSpecs.push({ label: tProducts('length'), value: `${dimensions.length} ${unit}` });
        }
        if (dimensions.width) {
            dimensionSpecs.push({ label: tProducts('width'), value: `${dimensions.width} ${unit}` });
        }
        if (dimensions.thickness) {
            dimensionSpecs.push({ label: tProducts('thickness'), value: `${dimensions.thickness} ${unit}` });
        }

        if (dimensionSpecs.length > 0) {
            specCategories.push({
                titleKey: 'dimensions',
                specs: dimensionSpecs
            });
        }
    }

    // Appearance
    if (specs?.appearance) {
        const appearanceSpecs: { label: string; value: string }[] = [];

        if (specs.appearance.colorCode) {
            appearanceSpecs.push({
                label: tProducts('color'),
                value: tProducts(`specValues.appearance.color.${specs.appearance.colorCode}` as keyof Messages['products'])
            });
        }
        if (specs.appearance.structureCode) {
            appearanceSpecs.push({
                label: tProducts('structure'),
                value: tProducts(`specValues.appearance.structure.${specs.appearance.structureCode}` as keyof Messages['products'])
            });
        }
        if (specs.installation?.vGroove) {
            appearanceSpecs.push({ label: tProducts('vGroove'), value: localizeSpecValue(specs.installation.vGroove, tProducts) });
        }

        if (appearanceSpecs.length > 0) {
            specCategories.push({
                titleKey: 'appearance',
                specs: appearanceSpecs
            });
        }
    }

    // Performance & Certifications
    if (specs?.performance || specs?.certifications || localizedSpecs?.certifications) {
        const performanceSpecs: { label: string; value: string }[] = [];

        if (specs?.performance?.waterResistanceCode) {
            performanceSpecs.push({
                label: tProducts('waterResistance'),
                value: tProducts(`specValues.performance.waterResistance.${specs.performance.waterResistanceCode}` as keyof Messages['products'])
            });
        }
        if (specs?.performance?.underfloorHeatingCode) {
            performanceSpecs.push({
                label: tProducts('underfloorHeating'),
                value: tProducts(`specValues.performance.underfloorHeating.${specs.performance.underfloorHeatingCode}` as keyof Messages['products'])
            });
        }
        // Warranty stays in i18n (localized text)
        if (localizedSpecs?.certifications?.warranty) {
            const warranty = localizedSpecs.certifications.warranty;
            const warrantyValue = typeof warranty === 'string'
                ? localizeSpecValue(warranty, tProducts)
                : `${localizeSpecValue(String(warranty.residential), tProducts)} (residential), ${localizeSpecValue(String(warranty.commercial), tProducts)} (commercial)`;

            performanceSpecs.push({
                label: tProducts('warranty'),
                value: warrantyValue
            });
        }
        if (specs?.certifications?.qualityMark) {
            performanceSpecs.push({
                label: tProducts('certifications'),
                value: specs.certifications.qualityMark
            });
        }

        if (performanceSpecs.length > 0) {
            specCategories.push({
                titleKey: 'performanceQuality',
                specs: performanceSpecs
            });
        }
    }

    const canonicalUrl = `https://ecovibefloors.com/${locale}/hybrid-wood/${product.pattern}/${product.slug}`;

    const { certIds, techIds } = await visibleCertIds(productCertificates(product), productTechnologies(product));
    const linkIds = [...certIds, ...techIds];

    return (
        <Stack>
            <ProductJsonLd
                name={localizedContent.name}
                description={localizedContent.description || localizedContent.seo.description}
                sku={product.sku}
                gtin={product.gtin}
                price={product.price}
                imageUrl={imageUrls[0]}
                url={canonicalUrl}
                brand="Ter Hürne"
            />
            {/* Product Details */}
            <PageLayoutContainer bgcolor="background.paper" py={{ xs: 4, md: 8 }}>
                <Breadcrumb items={breadcrumbItems} />
                <Grid container spacing={{ xs: 4, md: 12 }}>
                    {/* Product Images */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <ProductImageGallery
                            images={imageUrls}
                            productName={localizedContent.name}
                            layerImage={layerSrc ? { src: layerSrc, alt: tCertificates('images.render') } : null}
                        />
                    </Grid>

                    {/* Product Info */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={3}>
                            {/* Title and Price Row */}
                            <Stack spacing={2}>
                                <OriginBadge origin={resolveOrigin(product)} />
                                <Stack
                                    direction={{ xs: 'column', sm: 'row' }}
                                    spacing={{ xs: 1, sm: 2 }}
                                    alignItems={{ xs: 'flex-start', sm: 'baseline' }}
                                    justifyContent="space-between"
                                >
                                    <Typography variant="h3" component="h1" color="text.primary">
                                        {localizedContent.name}
                                    </Typography>
                                    <AuthenticatedPrice
                                        price={product.price}
                                        variant="h5"
                                        color="primary.main"
                                        fontWeight={600}
                                    />
                                </Stack>
                            </Stack>

                            <Divider />

                            {/* Dimensions */}
                            {dimensions && (
                                <Stack spacing={1.5}>
                                    {/* <Typography variant="h6" fontWeight={500} color="text.primary">
                                        {tProducts('dimensions')}
                                    </Typography> */}
                                    <Stack spacing={0.5}>
                                        {dimensions.length && (
                                            <Typography variant="body1" color="info.400">
                                                <strong>{tProducts('length')}:</strong> {dimensions.length} {tProducts('units.mm')}
                                            </Typography>
                                        )}
                                        {dimensions.width && (
                                            <Typography variant="body1" color="info.400">
                                                <strong>{tProducts('width')}:</strong> {dimensions.width} {tProducts('units.mm')}
                                            </Typography>
                                        )}
                                        {dimensions.thickness && (
                                            <Typography variant="body1" color="info.400">
                                                <strong>{tProducts('thickness')}:</strong> {dimensions.thickness} {tProducts('units.mm')}
                                            </Typography>
                                        )}
                                    </Stack>
                                </Stack>
                            )}

                            <Divider />

                            {/* Description */}
                            {localizedContent.description && (
                                <Typography variant="body1" color="info.400">
                                    <CertLinkedText text={localizedContent.description} ids={linkIds} />
                                </Typography>
                            )}

                            {/* Action Buttons */}
                            <ProductActions
                                product={{
                                    sku: product.sku,
                                    productName: localizedContent.name,
                                    collection: product.collection,
                                    pattern: product.pattern,
                                    price: product.price,
                                    imageUrl: imageUrls[0],
                                }}
                                addToBasketText={tProducts('addToBasket')}
                                removeFromBasketText={tProducts('removeFromBasket')}
                                orderSamplesText={tProducts('orderSamples')}
                            />

                            <ProductVariantPicker product={product} locale={locale} />

                            <Divider />

                            {/* Features */}
                            {localizedContent.features && localizedContent.features.length > 0 && (
                                <Stack spacing={2}>
                                    <Typography variant="h6" fontWeight={500}>{tProducts('keyFeatures')}</Typography>
                                    <Stack spacing={1}>
                                        {localizedContent.features.slice(0, 5).map((feature, index) => (
                                            <Typography key={index} variant="body1" color="info.400">
                                                • <CertLinkedText text={feature} ids={linkIds} />
                                            </Typography>
                                        ))}
                                    </Stack>
                                </Stack>
                            )}

                            {/* Product Codes */}
                            {/* <Stack spacing={1}>
                                <Typography variant="body2" color="info.400">
                                    <strong>SKU:</strong> {product.sku}
                                </Typography>
                                {product.gtin && (
                                    <Typography variant="body2" color="info.400">
                                        <strong>GTIN:</strong> {product.gtin}
                                    </Typography>
                                )}
                            </Stack> */}

                        </Stack>
                    </Grid>
                </Grid>
            </PageLayoutContainer>

            {linkIds.length > 0 && (
                <PageLayoutContainer bgcolor="grey.50" py={{ xs: 4, md: 8 }}>
                    <CertificatesBlock certificateIds={certIds} technologyIds={techIds} />
                </PageLayoutContainer>
            )}

            {/* Product Specifications Section */}
            {specCategories.length > 0 && (
                <PageLayoutContainer bgcolor="background.default" py={{ xs: 3, md: 6 }}>
                    <Stack spacing={4}>
                        <ProductSpecs
                            translationKey="products"
                            specCategories={specCategories}
                        />
                    </Stack>
                </PageLayoutContainer>
            )}

            <PageLayoutContainer pt={10} bgcolor="info.800">
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}
