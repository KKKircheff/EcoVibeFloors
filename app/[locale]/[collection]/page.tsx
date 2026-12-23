import 'server-only';
import { notFound } from 'next/navigation';
import { pickShowcaseProduct, showcaseImageNames, showcaseRank } from '@/lib/products/showcase';
import { Stack, Typography } from '@mui/material';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Footer from '@/components/organisms/footer/Footer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import { MobileShowroomCta } from '@/components/molecules/cta/MobileShowroomCta';
import { ProductCollectionGrid } from '@/components/organisms/grids/ProductCollectionGrid';
import { CategoryProducts } from '@/components/organisms/filters/CategoryProducts';
import { CategoryInfoSections } from '@/components/organisms/category-info/CategoryInfoSections';
import { routing } from '@/i18n/routing';
import { buildAlternates } from '@/lib/seo';
import { getProductsByCollection } from '@/lib/firebase/admin-products';
import { getStorageUrl } from '@/lib/utils/getStorageUrl';
import {
    CATALOGUE_COLLECTIONS,
    CATALOGUE_PATTERNS,
    isCatalogueCollection,
} from '@/lib/products/catalogue';

// One shared route for the 5 Ter Hürne categories. Static folders (oak, hybrid-wood, blog ...)
// always win over this dynamic segment, so the older pages are not affected.
export const dynamicParams = false;

interface CategoryPageProps {
    params: Promise<{ locale: string; collection: string }>;
}

export async function generateStaticParams() {
    return CATALOGUE_COLLECTIONS.flatMap((collection) =>
        routing.locales.map((locale) => ({ locale, collection }))
    );
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { locale, collection } = await params;
    if (!isCatalogueCollection(collection)) return {};

    const t = await getTranslations({ locale, namespace: `catalogue.${collection}` });
    return {
        title: t('metaTitle'),
        description: t('metaDescription'),
        alternates: buildAlternates(locale, `/${collection}`),
    };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { locale, collection } = await params;
    setRequestLocale(locale);

    if (!isCatalogueCollection(collection)) notFound();

    const t = await getTranslations(`catalogue.${collection}`);
    const tCatalogue = await getTranslations('catalogue');
    const tPatterns = await getTranslations('patterns');
    const tBreadcrumb = await getTranslations('breadcrumb');
    const tNames = await getTranslations('collections.names');

    const products = await getProductsByCollection(collection);
    const sortedProducts = [...products].sort(
        (a, b) =>
            showcaseRank(a) - showcaseRank(b) ||
            a.i18n[locale as 'bg' | 'en'].name.localeCompare(b.i18n[locale as 'bg' | 'en'].name)
    );

    // One card per pattern that really has public products. Drafts are filtered out upstream.
    const cards = CATALOGUE_PATTERNS[collection].flatMap((pattern) => {
        // The category card is a mood picture: prefer the lead product line, then a product with a room photo.
        const first = pickShowcaseProduct(products.filter((p) => p.pattern === pattern));
        if (!first) return [];

        const { mainName, hoverName } = showcaseImageNames(first);
        if (!mainName || !hoverName) return [];

        return [{
            title: tPatterns(pattern),
            description: tPatterns(`${pattern}Description`),
            mainImage: getStorageUrl(collection, pattern, first.sku, mainName).full,
            hoverImage: getStorageUrl(collection, pattern, first.sku, hoverName).full,
            imageAlt: tPatterns(pattern),
            navigationUrl: `/${collection}/${pattern}`,
        }];
    });

    // Intro photo: a room shot from the lead product, else its main picture. None → text-only intro.
    const introProduct = pickShowcaseProduct(products);
    const introName = introProduct && (showcaseImageNames(introProduct).roomName ?? showcaseImageNames(introProduct).mainName);
    const introImage =
        introProduct && introName
            ? getStorageUrl(collection, introProduct.pattern, introProduct.sku, introName).full
            : undefined;

    const breadcrumbItems = [
        { label: tBreadcrumb('home'), href: '/' },
        { label: tBreadcrumb('collections'), href: '/collections' },
        { label: tNames(collection) },
    ];

    return (
        <Stack>
            <PageLayoutContainer bgcolor="white" pt={{ xs: 3, md: 8 }} pb={0}>
                <Breadcrumb items={breadcrumbItems} />
                <Stack spacing={3} alignItems="center" textAlign="center">
                    <Typography variant="h1" fontWeight={600}>
                        {t('title')}
                    </Typography>
                    <Typography variant="h5" maxWidth="800px">
                        {t('intro')}
                    </Typography>
                </Stack>
            </PageLayoutContainer>

            <PageLayoutContainer bgcolor="primary.contrastText" py={{ xs: 6, md: 10 }}>
                {cards.length > 0 ? (
                    <ProductCollectionGrid title={t('title')} styles={cards} />
                ) : (
                    <Typography variant="h5" color="text.secondary" textAlign="center">
                        {tCatalogue('empty')}
                    </Typography>
                )}
            </PageLayoutContainer>

            {/* The list comes right after the type cards. Info texts, FAQ and the showroom block follow it;
                the home page still links to #info (first info band). */}
            {products.length > 0 && (
                <PageLayoutContainer bgcolor="white" py={{ xs: 6, md: 10 }} id="products">
                    <CategoryProducts category={collection} products={sortedProducts} showPriceUnit />
                </PageLayoutContainer>
            )}

            <CategoryInfoSections category={collection} introImage={introImage} />

            <PageLayoutContainer bgcolor="grey.50" py={{ xs: 6, md: 10 }}>
                <MobileShowroomCta />
            </PageLayoutContainer>

            <PageLayoutContainer pt={10} bgcolor="info.800">
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}
