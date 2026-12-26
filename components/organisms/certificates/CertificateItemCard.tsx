import 'server-only';
import Image from 'next/image';
import { Box, Stack, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { LogoImage } from '@/components/atoms/media/LogoImage';
import { BlogContent } from '@/components/atoms/typography/BlogContent';
import { PhoneReadMore } from '@/components/molecules/disclosure/PhoneReadMore';
import { certificateIcon } from '@/components/organisms/certificates/certificateIcons';
import { certScrollMargin } from '@/components/organisms/certificates/CertificatesBlock';
import type { CertificateMedia } from '@/components/organisms/certificates/certificateMedia';
import type { CertOrTechId, CertUsage } from '@/lib/products/certificates';
import { borderRadius } from '@/lib/styles/borderRadius';
import { caveat } from '@/lib/styles/theme';

interface CertificateItemCardProps {
    id: CertOrTechId;
    namespace: 'certificates' | 'technologies';
    /** Colour of the band the card sits on: the card takes the contrasting fill (no outline, square corners). */
    band: 'white' | 'grey';
    usage: CertUsage[];
    /** Official logo or badge (replaces the line icon) and layer render (card picture). An id with neither keeps the icon. */
    media?: CertificateMedia;
}

// Phones: the card is narrow, so its text is a bit smaller than the page intro. A plain media query leaves sm and up as they are.
const phoneTextSx = { '@media (max-width:599.95px)': { fontSize: '0.85rem', lineHeight: 1.6 } } as const;

// Copy is written by hand: a wrong shape renders nothing, not a crash.
function asStrings(value: unknown): string[] {
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
}

/** One certificate or technology: icon, name, short text, in-place long text, where to find it. */
export async function CertificateItemCard({ id, namespace, band, usage, media }: CertificateItemCardProps) {
    const t = await getTranslations();
    const key = `${namespace}.${id}`;
    const fill = band === 'grey' ? 'common.white' : 'grey.50';
    const logoAlt = media?.logoKey ? t(`certificatesPage.logos.${media.logoKey}`) : '';

    const paragraphs = t.has(`${key}.long`) ? asStrings(t.raw(`${key}.long`)) : [];
    const isCertificate = namespace === 'certificates';
    const issuer = isCertificate && t.has(`${key}.issuer`) ? t(`${key}.issuer`) : null;
    const officialUrl = isCertificate && t.has(`${key}.url`) ? t(`${key}.url`) : null;
    const foundIn = usage.filter((u) => t.has(`collections.names.${u.route}`));

    return (
        <Stack
            id={id}
            sx={{
                height: '100%',
                overflow: 'hidden',
                scrollMarginTop: certScrollMargin,
                bgcolor: fill,
                borderRadius: borderRadius.no,
            }}
        >
            {media?.render && (
                // Every render sits on the same light plate, so the cards share one family of colours.
                <Box position="relative" sx={{ height: { xs: 180, md: 220 }, flexShrink: 0, bgcolor: 'grey.50' }}>
                    <Image
                        src={media.render}
                        alt={t('certificatesPage.images.render')}
                        fill
                        quality={90}
                        sizes="(min-width: 1200px) 400px, (min-width: 900px) 45vw, 100vw"
                        style={{ objectFit: 'contain', padding: 12 }}
                    />
                </Box>
            )}

            <Stack alignItems="center" textAlign="center" sx={{ px: { xs: 1.75, sm: 3.5, md: 4 }, py: { xs: 3, md: 4 }, flexGrow: 1 }}>
                {media?.logo ? (
                    <LogoImage src={media.logo} alt={logoAlt} height={80} />
                ) : (
                    <Typography component="div" color="primary.main" sx={{ lineHeight: 0 }}>
                        {certificateIcon(id)}
                    </Typography>
                )}

                {/* h2 variant gives 32px on phones and 44px on desktop; it is rendered as h3 to keep the page outline. */}
                <Typography variant="h2" component="h3" fontFamily={caveat.style.fontFamily} color="info.500" sx={{ mt: 1 }}>
                    {t(`${key}.name`)}
                </Typography>

                {issuer && (
                    <Typography variant="body2" color="info.400" sx={{ mt: 0.5 }}>
                        {t('certificatesPage.labels.issuer')}: {issuer}
                    </Typography>
                )}

                {t.has(`${key}.short`) && (
                    <Typography variant="subtitle1" color="text.primary" sx={{ mt: 2, maxWidth: '56ch', ...phoneTextSx }}>
                        {t(`${key}.short`)}
                    </Typography>
                )}

                {paragraphs.length > 0 && (
                    // Phones: short text + "Read more". The long text stays in the HTML (hidden by CSS) for search engines.
                    <PhoneReadMore
                        moreLabel={t('certificatesPage.labels.readMore')}
                        lessLabel={t('certificatesPage.labels.readLess')}
                    >
                        <Stack spacing={2} alignItems="stretch" sx={{ width: '100%', textAlign: 'left', mt: 3 }}>
                            {paragraphs.map((text, i) => (
                                <BlogContent key={i} sx={phoneTextSx}>{text}</BlogContent>
                            ))}
                        </Stack>
                    </PhoneReadMore>
                )}

                {(officialUrl || foundIn.length > 0) && (
                    <Stack alignItems="center" sx={{ mt: 'auto', pt: 3, width: '100%' }}>
                        {officialUrl && (
                            <Typography variant="body1" fontWeight={600}>
                                <Box
                                    component="a"
                                    href={officialUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    sx={{ color: 'text.primary' }}
                                >
                                    {t('certificatesPage.labels.officialSite')} ↗
                                </Box>
                            </Typography>
                        )}
                        {foundIn.length > 0 && (
                            <>
                                <Typography variant="body1" color="info.400" sx={{ mt: officialUrl ? 2 : 0 }}>
                                    {t('certificatesPage.labels.whereToFind')}
                                </Typography>
                                <Stack
                                    direction="row"
                                    flexWrap="wrap"
                                    justifyContent="center"
                                    columnGap={1}
                                    rowGap={1}
                                    sx={{ mt: 0.5 }}
                                >
                                    {foundIn.map((u, i) => (
                                        <Typography key={u.route} variant="body1" fontWeight={500} component="span">
                                            {i > 0 && <Box component="span" sx={{ color: 'info.400', mr: 1 }}>·</Box>}
                                            <Link href={`/${u.route}`} style={{ color: 'inherit' }}>
                                                <Box component="span" sx={{ color: 'primary.main' }}>
                                                    {t(`collections.names.${u.route}`)} ({u.count})
                                                </Box>
                                            </Link>
                                        </Typography>
                                    ))}
                                </Stack>
                            </>
                        )}
                    </Stack>
                )}
            </Stack>
        </Stack>
    );
}
