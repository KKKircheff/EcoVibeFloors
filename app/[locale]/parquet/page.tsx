import 'server-only';
import { Stack } from '@mui/material';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

import { buildAlternates } from '@/lib/seo';
import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import { OakHero } from './OakHero.section';
import { OakOverview } from './(sections)/OakOverview.section';
import { OakFeatures } from './(sections)/OakFeatures.section';
import { OakPatterns } from './(sections)/OakPatterns.section';
import { OakCTA } from './(sections)/OakCTA.section';
import Footer from '@/components/organisms/footer/Footer';
import { CategoryProducts } from '@/components/organisms/filters/CategoryProducts';
import { getProductsByCollection } from '@/lib/firebase/admin-products';

export const dynamic = 'error';

interface OakPageProps {
    params: Promise<{
        locale: string;
    }>;
}

export async function generateMetadata({ params }: OakPageProps): Promise<Metadata> {
    const { locale } = await params;

    const t = await getTranslations({ locale, namespace: 'oak' });

    return {
        title: t('metaTitle'),
        description: t('metaDescription'),
        alternates: buildAlternates(locale, '/parquet'),
    };
}

export default async function OakPage({ params }: OakPageProps) {
    const { locale } = await params;

    // Enable static rendering
    setRequestLocale(locale);

    const t = await getTranslations({ locale, namespace: 'breadcrumb' });
    const tNames = await getTranslations({ locale, namespace: 'collections.names' });

    // DIG first (as every parquet list shows them), then Ter Hürne by name.
    const found = await getProductsByCollection('parquet');
    const byName = (a: (typeof found)[number], b: (typeof found)[number]) =>
        a.i18n[locale as 'bg' | 'en'].name.localeCompare(b.i18n[locale as 'bg' | 'en'].name);
    const products = [
        ...found.filter((p) => p.brand !== 'ter-hurne'),
        ...found.filter((p) => p.brand === 'ter-hurne').sort(byName),
    ];

    const breadcrumbItems = [
        { label: t('home'), href: '/' },
        { label: t('collections'), href: '/collections' },
        { label: tNames('parquet') }
    ];

    return (
        <Stack width={'100%'}>
            <PageLayoutContainer bgcolor='grey.50' pt={{ xs: 2, md: 4 }}>
                <Breadcrumb items={breadcrumbItems} />
                <OakHero />
            </PageLayoutContainer>

            <PageLayoutContainer bgcolor='grey.50' py={{ xs: 6, md: 10 }} id='oak-learn-more'>
                <OakPatterns />
            </PageLayoutContainer>

            {products.length > 0 && (
                <PageLayoutContainer bgcolor='white' py={{ xs: 6, md: 10 }} id='parquet-products'>
                    <CategoryProducts category='parquet' products={products} />
                </PageLayoutContainer>
            )}

            <PageLayoutContainer bgcolor='grey.50' py={{ xs: 6, md: 10 }}>
                <OakFeatures />
            </PageLayoutContainer>

            <PageLayoutContainer bgcolor='background.paper' py={{ xs: 6, md: 10 }}>
                <OakOverview />
            </PageLayoutContainer>

            <PageLayoutContainer bgcolor='primary.main' py={{ xs: 6, md: 10 }}>
                <OakCTA />
            </PageLayoutContainer>

            <PageLayoutContainer pt={10} bgcolor='info.800'>
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}