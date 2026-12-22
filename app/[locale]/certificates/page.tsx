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
import { certificateMedia } from '@/components/organisms/certificates/certificateMedia';
import { certUsageByCategory, type CertificateId, type CertOrTechId } from '@/lib/products/certificates';
import { getAllProducts } from '@/lib/firebase/admin-products';
import sofaNature from '../../../public/images/ter-hurne/photos/sofa-nature.webp';
import womanTree from '../../../public/images/ter-hurne/photos/woman-tree.webp';
import { Band } from './(sections)/Band.section';
import { CertLogoWall } from './(sections)/CertLogoWall.section';
import { CertificatesHero } from './(sections)/CertificatesHero.section';
import { FloorStructures } from './(sections)/FloorStructures.section';
import { IllustrationSplit } from './(sections)/IllustrationSplit.section';
import { leadSx } from './(sections)/textStyles';

interface CertificatesPageProps {
    params: Promise<{ locale: string }>;
}

type GroupKey = 'air' | 'wood' | 'data' | 'surface' | 'joints' | 'core';
type Bg = 'white' | 'grey';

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

    // Band colours alternate from the white hero down; the cards in a band take the opposite fill.
    const bgState: { next: Bg } = { next: 'grey' };
    const takeBg = (): Bg => {
        const bg = bgState.next;
        bgState.next = bg === 'grey' ? 'white' : 'grey';
        return bg;
    };

    const card = (namespace: 'certificates' | 'technologies', id: CertOrTechId, band: Bg) => (
        <CertificateItemCard
            id={id}
            namespace={namespace}
            band={band}
            usage={usage.get(id) ?? []}
            media={certificateMedia(id)}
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
            <Typography variant="body1" color="text.secondary" sx={leadSx}>
                {t(`certificatesPage.groups.${key}.lead`)}
            </Typography>
        </Stack>
    );

    // Cards of a group: 1 per row on phone, 2 on md, 3 on lg when the group has 3+ items.
    // Exactly 2 or 4 items stay 2 per row so no lone card is left on the last row.
    const cardGrid = (namespace: 'certificates' | 'technologies', ids: readonly CertOrTechId[], band: Bg) => (
        <Grid container spacing={3}>
            {ids.map((id) => (
                <Grid key={id} size={{ xs: 12, md: 6, lg: ids.length < 3 || ids.length === 4 ? 6 : 4 }}>
                    {card(namespace, id, band)}
                </Grid>
            ))}
        </Grid>
    );

    // A real Ter Hürne photo beside the stacked cards of a group.
    const photoSplit = (
        namespace: 'certificates' | 'technologies',
        g: { key: GroupKey; ids: readonly CertOrTechId[] },
        bg: Bg,
        photo: { image: typeof sofaNature; alt: string; side: 'left' | 'right' }
    ) => (
        <IllustrationSplit image={photo.image} alt={photo.alt} imageSide={photo.side} fit="stretch">
            {groupHeading(g.key)}
            <Stack spacing={3}>
                {g.ids.map((id) => (
                    <div key={id}>{card(namespace, id, bg)}</div>
                ))}
            </Stack>
        </IllustrationSplit>
    );

    const groupBand = (
        namespace: 'certificates' | 'technologies',
        g: { key: GroupKey; ids: readonly CertOrTechId[] }
    ): ReactNode => {
        const bg = takeBg();

        let content: ReactNode;
        if (g.key === 'air') {
            content = photoSplit(namespace, g, bg, {
                image: sofaNature,
                alt: t('certificatesPage.images.sofaNature'),
                side: 'right',
            });
        } else if (g.key === 'wood') {
            content = photoSplit(namespace, g, bg, {
                image: womanTree,
                alt: t('certificatesPage.images.womanTree'),
                side: 'left',
            });
        } else if (g.key === 'data') {
            content = (
                <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
                    <Grid size={{ xs: 12, md: 5 }}>{groupHeading(g.key)}</Grid>
                    <Grid size={{ xs: 12, md: 7 }}>{card(namespace, g.ids[0], bg)}</Grid>
                </Grid>
            );
        } else {
            content = (
                <>
                    {groupHeading(g.key)}
                    {cardGrid(namespace, g.ids, bg)}
                </>
            );
        }

        return (
            <Band key={g.key} bg={bg} id={`group-${g.key}`}>
                {content}
            </Band>
        );
    };

    // Colours are taken in page order (each call flips the next one), so build the bands top to bottom.
    const certsPartBg = certGroups.length > 0 ? takeBg() : 'grey';
    const certGroupBands = certGroups.map((g) => groupBand('certificates', g));
    const structuresBg = takeBg();
    const techPartBg = techGroups.length > 0 ? takeBg() : 'grey';
    const techGroupBands = techGroups.map((g) => groupBand('technologies', g));
    // The closing CTA band takes the colour opposite to the last band.
    const ctaWhite = bgState.next === 'white';

    return (
        <Stack>
            <CertificatesHero certCount={certCount} techCount={techCount} />

            {certGroups.length > 0 && (
                <>
                    <Band bg={certsPartBg} id="certificates-part">
                        <Stack spacing={{ xs: 4, md: 6 }}>
                            <Stack spacing={3}>
                                <BlogTitle component="h2">{t('certificatesPage.certificatesPart.title')}</BlogTitle>
                                <Typography variant="body1" color="text.secondary" sx={leadSx}>
                                    {t('certificatesPage.certificatesPart.intro')}
                                </Typography>
                            </Stack>
                            <CertLogoWall ids={certGroups.flatMap((g) => g.ids) as CertificateId[]} />
                        </Stack>
                    </Band>
                    {certGroupBands}
                </>
            )}

            <FloorStructures bg={structuresBg} />

            {techGroups.length > 0 && (
                <>
                    <Band bg={techPartBg} id="technologies-part">
                        <Stack spacing={{ xs: 5, md: 7 }}>
                            <Stack spacing={3}>
                                <BlogTitle component="h2">{t('certificatesPage.technologiesPart.title')}</BlogTitle>
                                <Typography variant="body1" color="text.secondary" sx={leadSx}>
                                    {t('certificatesPage.technologiesPart.intro')}
                                </Typography>
                            </Stack>
                            {tiles(techGroups)}
                        </Stack>
                    </Band>
                    {techGroupBands}
                </>
            )}

            <PageLayoutContainer bgcolor={ctaWhite ? 'common.white' : 'grey.50'} py={{ xs: 6, md: 10 }}>
                <MobileShowroomCta />
            </PageLayoutContainer>

            <PageLayoutContainer pt={10} bgcolor="info.800">
                <Footer />
            </PageLayoutContainer>
        </Stack>
    );
}
