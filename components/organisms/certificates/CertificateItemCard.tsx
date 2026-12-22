import 'server-only';
import Image from 'next/image';
import { Box, Stack, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { LogoImage } from '@/components/atoms/media/LogoImage';
import { BlogContent } from '@/components/atoms/typography/BlogContent';
import { ReadMore } from '@/components/molecules/disclosure/ReadMore';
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
    /** Real Ter Hürne logo (replaces the line icon) and layer render (card picture). An id with neither keeps the icon. */
    media?: CertificateMedia;
}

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

            <Stack spacing={2} alignItems="center" textAlign="center" sx={{ p: { xs: 3, md: 4 }, flexGrow: 1 }}>
                {media?.logo ? (
                    <LogoImage src={media.logo} alt={logoAlt} height={80} />
                ) : (
                    <Typography component="div" color="primary.main" sx={{ lineHeight: 0 }}>
                        {certificateIcon(id)}
                    </Typography>
                )}

                <Typography variant="h3" component="h3" fontFamily={caveat.style.fontFamily} color="info.500">
                    {t(`${key}.name`)}
                </Typography>

                {issuer && (
                    <Typography variant="body2" color="text.secondary">
                        {t('certificatesPage.labels.issuer')}: {issuer}
                    </Typography>
                )}

                {t.has(`${key}.short`) && (
                    <Typography variant="subtitle2" color="text.secondary">
                        {t(`${key}.short`)}
                    </Typography>
                )}

                {paragraphs.length > 0 && (
                    <ReadMore
                        moreLabel={t('certificatesPage.labels.readMore')}
                        lessLabel={t('certificatesPage.labels.readLess')}
                    >
                        {paragraphs.map((text, i) => (
                            <BlogContent key={i}>{text}</BlogContent>
                        ))}
                    </ReadMore>
                )}

                <Stack spacing={1} alignItems="center" sx={{ mt: 'auto !important', pt: 1 }}>
                    {foundIn.length > 0 && (
                        <Typography variant="body2" color="text.secondary">
                            <strong>{t('certificatesPage.labels.whereToFind')}:</strong>{' '}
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

                    {officialUrl && (
                        <Typography variant="body2">
                            <Box
                                component="a"
                                href={officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{ color: 'primary.main', fontWeight: 600 }}
                            >
                                {t('certificatesPage.labels.officialSite')} ↗
                            </Box>
                        </Typography>
                    )}
                </Stack>
            </Stack>
        </Stack>
    );
}
