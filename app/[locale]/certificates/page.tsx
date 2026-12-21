import 'server-only';
import { Link as MuiLink, Stack, Typography } from '@mui/material';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { buildAlternates } from '@/lib/seo';
import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Footer from '@/components/organisms/footer/Footer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import { BlogTitle } from '@/components/atoms/typography/BlogTitle';
import { BlogContent } from '@/components/atoms/typography/BlogContent';
import { certificateIcon } from '@/components/organisms/certificates/certificateIcons';
import { certScrollMargin } from '@/components/organisms/certificates/CertificatesBlock';
import { CERTIFICATES, TECHNOLOGIES } from '@/lib/products/certificates';

interface CertificatesPageProps {
    params: Promise<{ locale: string }>;
}

// Copy is written by hand: a wrong shape renders nothing, not a crash.
function asArray<T>(value: unknown): T[] {
    return Array.isArray(value) ? (value as T[]) : [];
}

export async function generateMetadata({ params }: CertificatesPageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'certificatesPage' });
    const ogImageUrl = `https://ecovibefloors.com/images/OG-${locale}.webp`;
    const url = `https://ecovibefloors.com/${locale}/certificates`;

    return {
        title: t('meta.title'),
        description: t('meta.description'),
        openGraph: {
            title: t('meta.title'),
            description: t('meta.description'),
            type: 'website',
            url,
            siteName: 'EcoVibeFloors',
            locale: locale === 'bg' ? 'bg_BG' : 'en_US',
            images: [{ url: ogImageUrl, width: 1200, height: 630, alt: t('meta.title') }],
        },
        twitter: {
            card: 'summary_large_image',
            title: t('meta.title'),
            description: t('meta.description'),
            images: [ogImageUrl],
        },
        alternates: buildAlternates(locale, '/certificates'),
    };
}

export default async function CertificatesPage({ params }: CertificatesPageProps) {
    const { locale } = await params;
    setRequestLocale(locale);

    const t = await getTranslations();
    const tBreadcrumb = await getTranslations('breadcrumb');

    const section = (namespace: 'certificates' | 'technologies', id: string) => {
        if (!t.has(`${namespace}.${id}.name`)) return null; // deploy guard: no copy, no section
        const paragraphs = t.has(`${namespace}.${id}.long`) ? asArray<string>(t.raw(`${namespace}.${id}.long`)) : [];
        const hasOfficial = namespace === 'certificates' && t.has(`certificates.${id}.url`);
        return (
            <Stack key={id} id={id} spacing={2} sx={{ scrollMarginTop: certScrollMargin }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <Typography component="div" color="primary.500" sx={{ flexShrink: 0 }}>
                        {certificateIcon(id)}
                    </Typography>
                    <BlogTitle component="h3">{t(`${namespace}.${id}.name`)}</BlogTitle>
                </Stack>
                {paragraphs.map((text, i) => (
                    <BlogContent key={i}>{text}</BlogContent>
                ))}
                {namespace === 'certificates' && t.has(`certificates.${id}.issuer`) && (
                    <Typography variant="body2" color="info.400">
                        <strong>{t('certificatesPage.issuer')}:</strong> {t(`certificates.${id}.issuer`)}
                    </Typography>
                )}
                {hasOfficial && (
                    <MuiLink
                        href={t(`certificates.${id}.url`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        color="primary"
                        underline="hover"
                    >
                        {t('certificatesPage.officialSite')}
                    </MuiLink>
                )}
            </Stack>
        );
    };

    const certSections = CERTIFICATES.map((id) => section('certificates', id)).filter(Boolean);
    const techSections = TECHNOLOGIES.map((id) => section('technologies', id)).filter(Boolean);

    return (
        <Stack>
            <PageLayoutContainer bgcolor="background.paper" pt={{ xs: 12, md: 16 }} pb={{ xs: 4, md: 6 }}>
                <Breadcrumb
                    items={[
                        { label: tBreadcrumb('home'), href: '/' },
                        { label: t('certificatesPage.breadcrumb') },
                    ]}
                />
                <Stack spacing={3}>
                    <Typography variant="h2" component="h1" color="info.500">
                        {t('certificatesPage.title')}
                    </Typography>
                    <BlogContent>{t('certificatesPage.intro')}</BlogContent>
                </Stack>
            </PageLayoutContainer>

            {certSections.length > 0 && (
                <PageLayoutContainer bgcolor="grey.50" py={{ xs: 6, md: 10 }}>
                    <Stack spacing={6}>
                        <BlogTitle component="h2">{t('certificatesPage.certificatesTitle')}</BlogTitle>
                        {certSections}
                    </Stack>
                </PageLayoutContainer>
            )}

            {techSections.length > 0 && (
                <PageLayoutContainer bgcolor="background.paper" py={{ xs: 6, md: 10 }}>
                    <Stack spacing={6}>
                        <BlogTitle component="h2">{t('certificatesPage.technologiesTitle')}</BlogTitle>
                        {techSections}
                    </Stack>
                </PageLayoutContainer>
            )}

            <PageLayoutContainer pt={10} bgcolor="info.800">
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}
