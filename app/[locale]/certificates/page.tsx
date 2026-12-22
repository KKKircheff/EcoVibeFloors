import 'server-only';
import type { ReactNode } from 'react';
import { Grid, Stack, Typography } from '@mui/material';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { buildAlternates } from '@/lib/seo';
import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Footer from '@/components/organisms/footer/Footer';
import { MobileShowroomCta } from '@/components/molecules/cta/MobileShowroomCta';
import { BlogTitle } from '@/components/atoms/typography/BlogTitle';
import { FeatureIconCard } from '@/components/organisms/cards/FeatureIconCard';
import { CertificateItemCard } from '@/components/organisms/certificates/CertificateItemCard';
import { certificateGroupIcon } from '@/components/organisms/certificates/certificateIcons';
import { certificateImage } from '@/components/organisms/certificates/certificateImages';
import { certScrollMargin } from '@/components/organisms/certificates/CertificatesBlock';
import { certUsageByCategory, type CertOrTechId } from '@/lib/products/certificates';
import { getAllProducts } from '@/lib/firebase/admin-products';
import forestImage from '../../../public/images/certificates/forest.webp';
import layersImage from '../../../public/images/certificates/layers.webp';
import { Band } from './(sections)/Band.section';
import { CertificatesHero } from './(sections)/CertificatesHero.section';
import { IllustrationSplit } from './(sections)/IllustrationSplit.section';

interface CertificatesPageProps {
    params: Promise<{ locale: string }>;
}

type GroupKey = 'air' | 'wood' | 'data' | 'surface' | 'joints' | 'core';

// Groups follow the technologies fact sheet. A group with no copy yet is hidden.
const CERT_GROUPS: { key: GroupKey; ids: readonly CertOrTechId[] }[] = [
    { key: 'air', ids: ['voc-a-plus', 'blue-angel'] },
    { key: 'wood', ids: ['fsc', 'pefc'] },
    { key: 'data', ids: ['epd'] },
];
const TECH_GROUPS: { key: GroupKey; ids: readonly CertOrTechId[] }[] = [
    { key: 'surface', ids: ['nature-protec-evo', 'nature-protec-olio', 'multisense-protec', 'corundum-surface'] },
    { key: 'joints', ids: ['clickiteasy', 'clickiteasy-pro', 'clickiteasy-hb', 'lockiteasy', 'smartconnect-pro-aqua'] },
    { key: 'core', ids: ['wood-powder', 'aqua-seal', 'talcusan'] },
];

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

    // Deploy guard: no copy, no item.
    const hasCopy = (namespace: 'certificates' | 'technologies', id: string) => t.has(`${namespace}.${id}.name`);
    const visible = (namespace: 'certificates' | 'technologies', groups: typeof CERT_GROUPS) =>
        groups
            .map((g) => ({ ...g, ids: g.ids.filter((id) => hasCopy(namespace, id)) }))
            .filter((g) => g.ids.length > 0);

    const certGroups = visible('certificates', CERT_GROUPS);
    const techGroups = visible('technologies', TECH_GROUPS);
    const certCount = certGroups.reduce((n, g) => n + g.ids.length, 0);
    const techCount = techGroups.reduce((n, g) => n + g.ids.length, 0);

    // Only surface technologies get a photo; the rest resolve to null at once.
    const images = new Map(
        await Promise.all(
            techGroups.flatMap((g) => g.ids).map(async (id) => [id, await certificateImage(id, products, locale)] as const)
        )
    );

    const card = (namespace: 'certificates' | 'technologies', id: CertOrTechId, band: 'white' | 'grey') => (
        <CertificateItemCard
            id={id}
            namespace={namespace}
            band={band}
            usage={usage.get(id) ?? []}
            image={images.get(id)}
        />
    );

    const tiles = (groups: { key: GroupKey }[]) => (
        <Grid container spacing={{ xs: 6, md: 4 }}>
            {groups.map((g) => (
                <Grid key={g.key} size={{ xs: 12, md: 4 }}>
                    <FeatureIconCard
                        icon={certificateGroupIcon(g.key)}
                        title={t(`certificatesPage.groups.${g.key}.title`)}
                        description={t(`certificatesPage.groups.${g.key}.tile`)}
                        href={`#group-${g.key}`}
                    />
                </Grid>
            ))}
        </Grid>
    );

    const groupHeading = (key: GroupKey) => (
        <Stack spacing={2} pb={{ xs: 3, md: 5 }}>
            <BlogTitle component="h2">{t(`certificatesPage.groups.${key}.title`)}</BlogTitle>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '65ch', lineHeight: 1.7 }}>
                {t(`certificatesPage.groups.${key}.lead`)}
            </Typography>
        </Stack>
    );

    // Cards of a group: 1 per row on phone, 2 on md, 3 on lg when the group has 3+ items.
    // Exactly 2 or 4 items stay 2 per row so no lone card is left on the last row.
    const cardGrid = (namespace: 'certificates' | 'technologies', ids: readonly CertOrTechId[], band: 'white' | 'grey') => (
        <Grid container spacing={3}>
            {ids.map((id) => (
                <Grid key={id} size={{ xs: 12, md: 6, lg: ids.length < 3 || ids.length === 4 ? 6 : 4 }}>
                    {card(namespace, id, band)}
                </Grid>
            ))}
        </Grid>
    );

    // Group bands alternate colour, starting white after each grey part band.
    const groupBand = (
        namespace: 'certificates' | 'technologies',
        g: { key: GroupKey; ids: readonly CertOrTechId[] },
        index: number
    ): ReactNode => {
        const bg = index % 2 === 0 ? 'white' : 'grey';
        const cardBand = bg;

        // Wood: the forest picture beside two stacked cards. Data: one card beside its heading.
        if (g.key === 'wood') {
            return (
                <Band key={g.key} bg={bg} id={`group-${g.key}`}>
                    <IllustrationSplit image={forestImage} alt={t('certificatesPage.images.forest')} imageSide="left" fit="stretch">
                        {groupHeading(g.key)}
                        <Stack spacing={3}>{g.ids.map((id) => <div key={id}>{card(namespace, id, cardBand)}</div>)}</Stack>
                    </IllustrationSplit>
                </Band>
            );
        }
        if (g.key === 'data') {
            return (
                <Band key={g.key} bg={bg} id={`group-${g.key}`}>
                    <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
                        <Grid size={{ xs: 12, md: 5 }}>{groupHeading(g.key)}</Grid>
                        <Grid size={{ xs: 12, md: 7 }}>{card(namespace, g.ids[0], cardBand)}</Grid>
                    </Grid>
                </Band>
            );
        }
        return (
            <Band key={g.key} bg={bg} id={`group-${g.key}`}>
                {groupHeading(g.key)}
                {cardGrid(namespace, g.ids, cardBand)}
            </Band>
        );
    };

    // The closing CTA band takes the colour opposite to the last group band.
    const lastGroupCount = techGroups.length || certGroups.length;
    const lastGroupWhite = lastGroupCount % 2 === 1;

    return (
        <Stack>
            <CertificatesHero certCount={certCount} techCount={techCount} />

            {certGroups.length > 0 && (
                <>
                    <Band bg="grey" id="certificates-part">
                        <Stack spacing={3} pb={{ xs: 5, md: 7 }}>
                            <BlogTitle component="h2">{t('certificatesPage.certificatesPart.title')}</BlogTitle>
                            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '65ch', lineHeight: 1.7 }}>
                                {t('certificatesPage.certificatesPart.intro')}
                            </Typography>
                        </Stack>
                        {tiles(certGroups)}
                    </Band>
                    {certGroups.map((g, i) => groupBand('certificates', g, i))}
                </>
            )}

            {techGroups.length > 0 && (
                <>
                    <Band bg="grey" id="technologies-part">
                        <Stack spacing={{ xs: 5, md: 7 }}>
                            <IllustrationSplit image={layersImage} alt={t('certificatesPage.images.layers')}>
                                <Stack spacing={3}>
                                    <BlogTitle component="h2">{t('certificatesPage.technologiesPart.title')}</BlogTitle>
                                    <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '65ch', lineHeight: 1.7 }}>
                                        {t('certificatesPage.technologiesPart.intro')}
                                    </Typography>
                                </Stack>
                            </IllustrationSplit>
                            {tiles(techGroups)}
                        </Stack>
                    </Band>
                    {techGroups.map((g, i) => groupBand('technologies', g, i))}
                </>
            )}

            <PageLayoutContainer bgcolor={lastGroupWhite ? 'grey.50' : 'common.white'} py={{ xs: 6, md: 10 }}>
                <MobileShowroomCta />
            </PageLayoutContainer>

            <PageLayoutContainer pt={10} bgcolor="info.800">
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}
