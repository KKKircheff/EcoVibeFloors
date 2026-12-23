import 'server-only';
import { notFound } from 'next/navigation';
import { Stack, Typography } from '@mui/material';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Footer from '@/components/organisms/footer/Footer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import { isParquetPattern, PARQUET_PATTERNS } from '@/lib/products/catalogue';
import { routing } from '@/i18n/routing';
import { Messages } from '@/global';
import { CategoryProducts } from '@/components/organisms/filters/CategoryProducts';
import { ProductGrid } from '@/components/organisms/grids/ProductGrid';
import { buildAlternates } from '@/lib/seo';
import { getProductsByCollectionAndPattern } from '@/lib/firebase/admin-products';

export const dynamicParams = false;

interface PatternPageProps {
    params: Promise<{
        locale: string;
        pattern: string;
    }>;
}

export async function generateStaticParams() {
    const patterns = PARQUET_PATTERNS;

    const params = [];
    for (const pattern of patterns) {
        for (const locale of routing.locales) {
            params.push({
                locale,
                pattern,
            });
        }
    }

    return params;
}

export async function generateMetadata({ params }: PatternPageProps): Promise<Metadata> {
    const { locale, pattern } = await params;

    if (!isParquetPattern(pattern)) {
        return {};
    }

    const tOak = await getTranslations({ locale, namespace: 'oak' });
    const tPatterns = await getTranslations({ locale, namespace: 'patterns' });

    const patternKey = pattern as keyof Messages['patterns'];
    const patternName = tPatterns(patternKey);
    const patternDescKey = `${pattern}Description` as keyof Messages['patterns'];

    return {
        title: `${tOak('title')} - ${patternName} | Eco Vibe Floors`,
        description: tPatterns(patternDescKey, {
            defaultValue: `Browse our Oak collection in ${patternName} pattern.`
        }),
        alternates: buildAlternates(locale, `/parquet/${pattern}`),
    };
}

export default async function OakPatternPage({ params }: PatternPageProps) {
    const { pattern, locale } = await params;

    // Enable static rendering
    setRequestLocale(locale);

    // Validate pattern
    if (!isParquetPattern(pattern)) {
        notFound();
    }

    const tOak = await getTranslations('oak');
    const tPatterns = await getTranslations('patterns');
    const tProducts = await getTranslations('products');
    const tBreadcrumb = await getTranslations('breadcrumb');
    const tNames = await getTranslations('collections.names');

    // DIG first in the order the page always had, then Ter Hürne sorted by name.
    const found = await getProductsByCollectionAndPattern('parquet', pattern);
    const products = [
        ...found.filter((p) => p.brand !== 'ter-hurne'),
        ...found
            .filter((p) => p.brand === 'ter-hurne')
            .sort((a, b) => a.i18n[locale as 'bg' | 'en'].name.localeCompare(b.i18n[locale as 'bg' | 'en'].name)),
    ];

    const patternKey = pattern as keyof Messages['patterns'];
    const patternDescKey = `${pattern}Description` as keyof Messages['patterns'];

    const breadcrumbItems = [
        { label: tBreadcrumb('home'), href: '/' },
        { label: tBreadcrumb('collections'), href: '/collections' },
        { label: tNames('parquet'), href: '/parquet' },
        { label: tPatterns(patternKey) },
    ];

    return (
        <Stack>
            <PageLayoutContainer bgcolor="white" pt={{ xs: 3, md: 8 }} pb={0}>
                <Breadcrumb items={breadcrumbItems} />
                <Stack spacing={3} alignItems="center" textAlign="center">
                    <Typography variant="h1" fontWeight={600}>
                        {tOak('title')} - {tPatterns(patternKey)}
                    </Typography>
                    <Typography variant="h5" maxWidth="800px">
                        {tPatterns(patternDescKey, {
                            defaultValue: tPatterns(patternKey)
                        })}
                    </Typography>
                </Stack>
            </PageLayoutContainer>

            <PageLayoutContainer bgcolor="primary.contrastText" py={{ xs: 6, md: 10 }}>
                {products.length > 0 ? (
                    <CategoryProducts category="parquet" products={products} showTitle={false} />
                ) : (
                    <ProductGrid products={[]} emptyMessage={tProducts('noProductsFound')} />
                )}
            </PageLayoutContainer>

            <PageLayoutContainer pt={10} bgcolor="info.800">
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}
