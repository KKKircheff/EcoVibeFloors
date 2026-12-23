import 'server-only';
import { notFound } from 'next/navigation';
import { showcaseRank } from '@/lib/products/showcase';
import { Stack, Typography } from '@mui/material';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Footer from '@/components/organisms/footer/Footer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import { MobileShowroomCta } from '@/components/molecules/cta/MobileShowroomCta';
import { CategoryProducts } from '@/components/organisms/filters/CategoryProducts';
import { ProductGrid } from '@/components/organisms/grids/ProductGrid';
import { routing } from '@/i18n/routing';
import { buildAlternates } from '@/lib/seo';
import { getProductsByCollectionAndPattern } from '@/lib/firebase/admin-products';
import {
    CATALOGUE_PATTERNS,
    isCatalogueCollection,
    isCataloguePattern,
} from '@/lib/products/catalogue';

// Closed list: only patterns that exist for the collection. Anything else is a 404.
export const dynamicParams = false;

interface PatternPageProps {
    params: Promise<{ locale: string; collection: string; pattern: string }>;
}

export async function generateStaticParams() {
    return Object.entries(CATALOGUE_PATTERNS).flatMap(([collection, patterns]) =>
        patterns.flatMap((pattern) =>
            routing.locales.map((locale) => ({ locale, collection, pattern }))
        )
    );
}

export async function generateMetadata({ params }: PatternPageProps): Promise<Metadata> {
    const { locale, collection, pattern } = await params;
    if (!isCataloguePattern(collection, pattern)) return {};

    const t = await getTranslations({ locale, namespace: `catalogue.${collection}` });
    const tPatterns = await getTranslations({ locale, namespace: 'patterns' });
    const patternName = tPatterns(pattern as 'plank');

    return {
        title: `${t('title')} - ${patternName} | Eco Vibe Floors`,
        description: t('metaDescription'),
        alternates: buildAlternates(locale, `/${collection}/${pattern}`),
    };
}

export default async function CataloguePatternPage({ params }: PatternPageProps) {
    const { locale, collection, pattern } = await params;
    setRequestLocale(locale);

    if (!isCatalogueCollection(collection) || !isCataloguePattern(collection, pattern)) notFound();

    const t = await getTranslations(`catalogue.${collection}`);
    const tCatalogue = await getTranslations('catalogue');
    const tPatterns = await getTranslations('patterns');
    const tBreadcrumb = await getTranslations('breadcrumb');
    const tNames = await getTranslations('collections.names');

    const found = await getProductsByCollectionAndPattern(collection, pattern);
    const products = [...found].sort(
        (a, b) =>
            showcaseRank(a) - showcaseRank(b) ||
            a.i18n[locale as 'bg' | 'en'].name.localeCompare(b.i18n[locale as 'bg' | 'en'].name)
    );

    const patternName = tPatterns(pattern as 'plank');
    const breadcrumbItems = [
        { label: tBreadcrumb('home'), href: '/' },
        { label: tBreadcrumb('collections'), href: '/collections' },
        { label: tNames(collection), href: `/${collection}` },
        { label: patternName },
    ];

    return (
        <Stack>
            <PageLayoutContainer bgcolor="white" pt={{ xs: 3, md: 8 }} pb={0}>
                <Breadcrumb items={breadcrumbItems} />
                <Stack spacing={3} alignItems="center" textAlign="center">
                    <Typography variant="h1" fontWeight={600}>
                        {t('title')} - {patternName}
                    </Typography>
                    <Typography variant="h5" maxWidth="800px">
                        {tPatterns(`${pattern}Description` as 'plankDescription')}
                    </Typography>
                </Stack>
            </PageLayoutContainer>

            <PageLayoutContainer bgcolor="primary.contrastText" py={{ xs: 6, md: 10 }}>
                {products.length > 0 ? (
                    <CategoryProducts category={collection} products={products} showPriceUnit showTitle={false} />
                ) : (
                    <ProductGrid
                        products={[]}
                        emptyMessage={tCatalogue('empty')}
                        emptyAction={<MobileShowroomCta />}
                    />
                )}
            </PageLayoutContainer>

            <PageLayoutContainer pt={10} bgcolor="info.800">
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}
