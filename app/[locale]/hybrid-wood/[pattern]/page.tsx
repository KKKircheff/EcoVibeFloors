import 'server-only';
import { notFound } from 'next/navigation';
import { Stack, Typography } from '@mui/material';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Footer from '@/components/organisms/footer/Footer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import { isValidPattern, ProductPattern } from '@/types/products';
import { routing } from '@/i18n/routing';
import { Messages } from '@/global';
import { CategoryProducts } from '@/components/organisms/filters/CategoryProducts';
import { ProductGrid } from '@/components/organisms/grids/ProductGrid';
import { getProductsByCollectionAndPattern } from '@/lib/firebase/admin-products';
import { buildAlternates } from '@/lib/seo';
import { sortForList } from '@/lib/products/listOrder';

export const dynamicParams = true;

interface PatternPageProps {
    params: Promise<{
        locale: string;
        pattern: string;
    }>;
}

export async function generateStaticParams() {
    const patterns: ProductPattern[] = [
        'classic-evo',
        'noblessse-evo',
        'herringbone-evo',
        'classic-olio',
        'noblessse-olio',
        'herringbone-olio'
    ];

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

    if (!isValidPattern(pattern)) {
        return {};
    }

    const tHybrid = await getTranslations({ locale, namespace: 'hybridWood.hero' });
    const tPatterns = await getTranslations({ locale, namespace: 'patterns' });

    const patternKey = pattern as keyof Messages['patterns'];
    const patternName = tPatterns(patternKey);
    const patternDescKey = `${pattern}Description` as keyof Messages['patterns'];

    return {
        title: `${tHybrid('title')} - ${patternName} | Eco Vibe Floors`,
        description: tPatterns(patternDescKey, {
            defaultValue: `Browse our Hybrid Wood collection in ${patternName} pattern.`
        }),
        alternates: buildAlternates(locale, `/hybrid-wood/${pattern}`),
    };
}

export default async function HybridWoodPatternPage({ params }: PatternPageProps) {
    const { pattern, locale } = await params;

    // Enable static rendering
    setRequestLocale(locale);

    // Validate pattern
    if (!isValidPattern(pattern)) {
        notFound();
    }

    const tHybrid = await getTranslations('hybridWood.hero');
    const tPatterns = await getTranslations('patterns');
    const tProducts = await getTranslations('products');
    const tBreadcrumb = await getTranslations('breadcrumb');
    const tNavigation = await getTranslations('navigation');

    const found = await getProductsByCollectionAndPattern('hybrid-wood', pattern);
    const products = sortForList(found, locale);

    const patternKey = pattern as keyof Messages['patterns'];
    const patternDescKey = `${pattern}Description` as keyof Messages['patterns'];

    const breadcrumbItems = [
        { label: tBreadcrumb('home'), href: '/' },
        { label: tBreadcrumb('collections'), href: '/collections' },
        { label: tNavigation('hybridWood'), href: '/hybrid-wood' },
        { label: tPatterns(patternKey) },
    ];

    return (
        <Stack>
            <PageLayoutContainer bgcolor="white" pt={{ xs: 3, md: 8 }} pb={0}>
                <Breadcrumb items={breadcrumbItems} />
                <Stack spacing={3} alignItems="center" textAlign="center">
                    <Typography variant="h1" fontWeight={600}>
                        {tHybrid('title')} - {tPatterns(patternKey)}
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
                    <CategoryProducts category="hybrid-wood" products={products} showTitle={false} />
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
