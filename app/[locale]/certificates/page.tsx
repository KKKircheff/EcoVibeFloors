import 'server-only';
import Image from 'next/image';
import { Box, Stack, Typography } from '@mui/material';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { buildAlternates } from '@/lib/seo';
import { Link } from '@/i18n/navigation';
import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import { ArticleSidebarLayout } from '@/components/layout/ArticleSidebarLayout';
import { ArticleHeader } from '@/components/organisms/article/ArticleHeader';
import Footer from '@/components/organisms/footer/Footer';
import { HeroImage } from '@/components/molecules/media/HeroImage';
import { TocCard, type TocItem } from '@/components/molecules/toc/TocCard';
import { TocChipRow } from '@/components/molecules/toc/TocChipRow';
import { MobileShowroomCta } from '@/components/molecules/cta/MobileShowroomCta';
import PrimaryActionButton from '@/components/atoms/buttons/PrimaryActionButton';
import { BlogTitle } from '@/components/atoms/typography/BlogTitle';
import { BlogContent } from '@/components/atoms/typography/BlogContent';
import { certificateIcon } from '@/components/organisms/certificates/certificateIcons';
import { certificateImage } from '@/components/organisms/certificates/certificateImages';
import { certScrollMargin } from '@/components/organisms/certificates/CertificatesBlock';
import { CERTIFICATES, certUsageByCategory, type CertOrTechId, type TechnologyId } from '@/lib/products/certificates';
import { pickShowcaseProduct, roomImageIndex, showcaseImageNames } from '@/lib/products/showcase';
import { getAllProducts } from '@/lib/firebase/admin-products';
import { getStorageUrl } from '@/lib/utils/getStorageUrl';

interface CertificatesPageProps {
    params: Promise<{ locale: string }>;
}

// Groups as in the technologies fact sheet. A group with no copy yet is hidden.
const TECHNOLOGY_GROUPS: { key: 'surface' | 'joints' | 'core'; ids: readonly TechnologyId[] }[] = [
    { key: 'surface', ids: ['nature-protec-evo', 'nature-protec-olio', 'multisense-protec', 'corundum-surface'] },
    { key: 'joints', ids: ['clickiteasy', 'clickiteasy-pro', 'clickiteasy-hb', 'lockiteasy', 'smartconnect-pro-aqua'] },
    { key: 'core', ids: ['wood-powder', 'aqua-seal', 'talcusan'] },
];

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
    const products = await getAllProducts();
    const usage = certUsageByCategory(products);

    // Hero: a room photo of one Ter Hürne parquet, from our own Storage.
    const heroProduct = pickShowcaseProduct(
        products.filter((p) => p.collection === 'parquet' && p.brand === 'ter-hurne' && roomImageIndex(p) >= 0)
    );
    const heroName = heroProduct ? showcaseImageNames(heroProduct).roomName : undefined;
    const heroSrc =
        heroProduct && heroName
            ? getStorageUrl(heroProduct.collection, heroProduct.pattern, heroProduct.sku, heroName).full
            : null;

    // Deploy guard: no copy, no item.
    const hasCopy = (namespace: 'certificates' | 'technologies', id: string) => t.has(`${namespace}.${id}.name`);

    const card = (namespace: 'certificates' | 'technologies', id: CertOrTechId) => {
        const paragraphs = t.has(`${namespace}.${id}.long`) ? asArray<string>(t.raw(`${namespace}.${id}.long`)) : [];
        const hasOfficial = namespace === 'certificates' && t.has(`certificates.${id}.url`);
        const image = namespace === 'technologies' ? certificateImage(id, products, locale) : null;
        const foundIn = (usage.get(id) ?? []).filter((u) => t.has(`collections.names.${u.route}`));

        return (
            <Stack
                key={id}
                id={id}
                spacing={2}
                sx={{
                    scrollMarginTop: certScrollMargin,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    p: { xs: 3, md: 4 },
                }}
            >
                <Stack direction="row" spacing={2} alignItems="center">
                    <Typography component="div" color="primary.500" sx={{ flexShrink: 0 }}>
                        {certificateIcon(id)}
                    </Typography>
                    <BlogTitle component="h3">{t(`${namespace}.${id}.name`)}</BlogTitle>
                </Stack>

                {image && (
                    <Box position="relative" sx={{ height: { xs: 180, md: 240 }, borderRadius: 2, overflow: 'hidden' }}>
                        <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            quality={90}
                            sizes="(min-width: 1200px) 40vw, 90vw"
                            style={{ objectFit: 'cover' }}
                        />
                    </Box>
                )}

                {paragraphs.map((text, i) => (
                    <BlogContent key={i}>{text}</BlogContent>
                ))}

                {namespace === 'certificates' && t.has(`certificates.${id}.issuer`) && (
                    <Typography variant="body2" color="info.400">
                        <strong>{t('certificatesPage.issuer')}:</strong> {t(`certificates.${id}.issuer`)}
                    </Typography>
                )}

                {hasOfficial && (
                    <Stack alignItems="flex-start">
                        <PrimaryActionButton
                            variant="outlined"
                            href={t(`certificates.${id}.url`)}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('certificatesPage.officialSite')}
                        </PrimaryActionButton>
                    </Stack>
                )}

                {foundIn.length > 0 && (
                    <Typography variant="body2" color="info.400">
                        <strong>{t('certificatesPage.foundIn')}:</strong>{' '}
                        {foundIn.map((u, i) => (
                            <span key={u.route}>
                                {i > 0 && ' · '}
                                <Link href={`/${u.route}`} style={{ color: 'inherit' }}>
                                    {t(`collections.names.${u.route}`)} ({u.count})
                                </Link>
                            </span>
                        ))}
                    </Typography>
                )}
            </Stack>
        );
    };

    const certIds = CERTIFICATES.filter((id) => hasCopy('certificates', id));
    const groups = TECHNOLOGY_GROUPS.map((g) => ({ ...g, ids: g.ids.filter((id) => hasCopy('technologies', id)) })).filter(
        (g) => g.ids.length > 0
    );

    const tocItems: TocItem[] = [
        ...certIds.map((id) => ({ text: t(`certificates.${id}.name`), anchor: id })),
        ...groups.flatMap((g) => g.ids.map((id) => ({ text: t(`technologies.${id}.name`), anchor: id }))),
    ];
    const tocLabel = t('certificatesPage.contents');

    const main = (
        <Stack spacing={5}>
            <Box display={{ xs: 'block', lg: 'none' }}>
                <TocChipRow items={tocItems} label={tocLabel} />
            </Box>

            {heroSrc && heroProduct && (
                <HeroImage
                    src={heroSrc}
                    alt={heroProduct.i18n[locale as 'bg' | 'en']?.name ?? heroProduct.i18n.en.name}
                    sizes="(min-width: 1200px) 60vw, 100vw"
                />
            )}

            {certIds.length > 0 && (
                <Stack spacing={3}>
                    <BlogTitle component="h2">{t('certificatesPage.certificatesTitle')}</BlogTitle>
                    {certIds.map((id) => card('certificates', id))}
                </Stack>
            )}

            {groups.length > 0 && (
                <Stack spacing={5}>
                    <BlogTitle component="h2">{t('certificatesPage.technologiesTitle')}</BlogTitle>
                    {groups.map((g) => (
                        <Stack key={g.key} spacing={3}>
                            <Typography variant="h5" component="h3" fontWeight={600} color="info.500">
                                {t(`certificatesPage.groups.${g.key}`)}
                            </Typography>
                            {g.ids.map((id) => card('technologies', id))}
                        </Stack>
                    ))}
                </Stack>
            )}
        </Stack>
    );

    return (
        <Stack>
            <ArticleSidebarLayout
                header={
                    <ArticleHeader
                        breadcrumbItems={[
                            { label: t('breadcrumb.home'), href: '/' },
                            { label: t('certificatesPage.breadcrumb') },
                        ]}
                        title={t('certificatesPage.title')}
                        subtitle={t('certificatesPage.intro')}
                    />
                }
                main={main}
                sidebar={
                    <Box display={{ xs: 'none', lg: 'block' }}>
                        <TocCard items={tocItems} label={tocLabel} />
                    </Box>
                }
            >
                <PageLayoutContainer bgcolor="grey.50" py={{ xs: 6, md: 10 }}>
                    <MobileShowroomCta />
                </PageLayoutContainer>
            </ArticleSidebarLayout>

            <PageLayoutContainer pt={10} bgcolor="info.800">
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}
