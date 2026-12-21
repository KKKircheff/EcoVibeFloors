import 'server-only';
import { Stack, Typography, Grid, Divider } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Footer from '@/components/organisms/footer/Footer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import ProductImageGallery from '@/components/organisms/product-detail/ProductImageGallery';
import ProductActions from '@/components/organisms/product-detail/ProductActions';
import { ProductSpecs } from '@/components/organisms/product-sections/ProductSpecs';
import { AuthenticatedPrice } from '@/components/molecules/price/AuthenticatedPrice';
import { ProductJsonLd } from '@/components/atoms/seo/ProductJsonLd';
import OriginBadge from '@/components/atoms/badges/OriginBadge';
import DesignFamilyLinks from '@/components/molecules/links/DesignFamilyLinks';
import { getProductsByDesignFamily } from '@/lib/firebase/admin-products';
import { resolveOrigin } from '@/lib/products/origin';
import { nameWithVariant } from '@/lib/products/displayName';
import { describeInfoPart, productInfoRow } from '@/lib/products/filters';
import { ProductInfoRow } from '@/components/atoms/typography/ProductInfoRow';
import { toRouteCollection } from '@/lib/products/catalogue';
import { getPriceUnit, type Product } from '@/types/products';
import { getStorageUrl } from '@/lib/utils/getStorageUrl';
import { buildSpecCategories } from './catalogueSpecCategories';
import { productCertificates, productTechnologies } from '@/lib/products/certificates';
import { CertLinkedText } from '@/components/atoms/typography/CertLinkedText';
import { CertificatesBlock, visibleCertIds } from '@/components/organisms/certificates/CertificatesBlock';

interface CatalogueProductDetailProps {
    product: Product;
    locale: string;
    /** Public URL folder (spc, lvt, parquet ...), not always product.collection. */
    routeCollection: string;
    pattern: string;
    slug: string;
}

/**
 * Product page body of the Ter Hürne range. Shared by the [collection] route and /parquet,
 * so the no-price-in-JSON-LD rule and the layout live in one place.
 */
export async function CatalogueProductDetail({
    product,
    locale,
    routeCollection,
    pattern,
    slug,
}: CatalogueProductDetailProps) {
    const tPatterns = await getTranslations('patterns');
    const tProducts = await getTranslations('products');
    const tBreadcrumb = await getTranslations('breadcrumb');
    const tNames = await getTranslations('collections.names');
    const tAll = await getTranslations();

    const content = product.i18n[locale as 'bg' | 'en'];
    const patternName = tPatterns(pattern as 'plank');
    // Alt text, basket and links use name + variant; the SEO title keeps the plain name.
    const fullName = nameWithVariant(content);
    const infoLabels = productInfoRow(product).map((slot) =>
        slot
            .map((part) => {
                const { path, values } = describeInfoPart(product.collection, part, locale);
                return tAll(path as 'filters.title', values);
            })
            .join(' ')
    );

    const breadcrumbItems = [
        { label: tBreadcrumb('home'), href: '/' },
        { label: tBreadcrumb('collections'), href: '/collections' },
        { label: tNames(routeCollection as 'parquet'), href: `/${routeCollection}` },
        { label: patternName, href: `/${routeCollection}/${pattern}` },
        { label: fullName },
    ];

    const imageUrls = product.images.map(
        (image) => getStorageUrl(product.collection, product.pattern, product.sku, image).full
    );

    const certs = productCertificates(product);
    const techs = productTechnologies(product);
    const { certIds, techIds } = await visibleCertIds(certs, techs);
    const linkIds = [...certIds, ...techIds];

    const specCategories = buildSpecCategories(product, (key) => tProducts(key as 'price'));
    const canonicalUrl = `https://ecovibefloors.com/${locale}/${routeCollection}/${pattern}/${slug}`;

    // Same design in other categories (e.g. LVT <-> SPC), and in other series of this category.
    const family = product.designFamily ? await getProductsByDesignFamily(product.designFamily) : [];
    const hrefOf = (p: Product) => `/${toRouteCollection(p.collection)}/${p.pattern}/${p.slug}`;
    const others = family.filter((p) => p.slug !== product.slug);
    const buildsByRoute = new Map<string, { name: string; href: string }[]>();
    for (const p of others.filter((o) => o.collection !== product.collection)) {
        const route = toRouteCollection(p.collection);
        const list = buildsByRoute.get(route) ?? [];
        list.push({ name: nameWithVariant(p.i18n[locale as 'bg' | 'en']), href: hrefOf(p) });
        buildsByRoute.set(route, list);
    }
    const otherBuilds = [...buildsByRoute].map(([route, items]) => ({
        label: tNames(route as 'parquet'),
        items,
    }));
    // Capped: a big decor can exist in many series.
    const sameLine = others
        .filter((p) => p.collection === product.collection)
        .slice(0, 6)
        .map((p) => ({ name: nameWithVariant(p.i18n[locale as 'bg' | 'en']), href: hrefOf(p) }));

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
                        <ProductImageGallery images={imageUrls} productName={fullName} />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={3}>
                            <Stack spacing={2}>
                                <OriginBadge origin={resolveOrigin(product)} />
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
                                <ProductInfoRow labels={infoLabels} variant="chips" />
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
                                        <CertLinkedText text={content.description} ids={linkIds} />
                                    </Typography>
                                </>
                            )}

                            <ProductActions
                                product={{
                                    sku: product.sku,
                                    productName: fullName,
                                    collection: product.collection,
                                    pattern: product.pattern,
                                    price: product.price,
                                    imageUrl: imageUrls[0],
                                }}
                                addToBasketText={tProducts('addToBasket')}
                                removeFromBasketText={tProducts('removeFromBasket')}
                                orderSamplesText={tProducts('orderSamples')}
                            />

                            <DesignFamilyLinks
                                title={tProducts('designFamily.otherBuilds')}
                                sameLineTitle={tProducts('designFamily.sameLine')}
                                otherBuilds={otherBuilds}
                                sameLine={sameLine}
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
                                                    • <CertLinkedText text={feature} ids={linkIds} />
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

            {linkIds.length > 0 && (
                <PageLayoutContainer bgcolor="grey.50" py={{ xs: 4, md: 8 }}>
                    <CertificatesBlock certificateIds={certIds} technologyIds={techIds} />
                </PageLayoutContainer>
            )}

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
