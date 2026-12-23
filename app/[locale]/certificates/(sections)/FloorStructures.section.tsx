import Image from 'next/image';
import { Box, Grid, Stack, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import { PhoneSlider } from '@/components/atoms/layout/PhoneSlider';
import { LogoImage } from '@/components/atoms/media/LogoImage';
import { BlogTitle } from '@/components/atoms/typography/BlogTitle';
import { STRUCTURE_LINES, type StructureLine } from '@/components/organisms/certificates/structureMedia';
import { logoFiles, pictogramFiles, renderFiles } from '@/components/organisms/certificates/thMedia';
import { Band } from './Band.section';
import { StructureTabs } from './StructureTabs';
import { leadSx } from './textStyles';

interface Layer {
    n: string;
    title: string;
    text: string;
}

// Copy is written by hand: a wrong shape renders nothing, not a crash.
function asLayers(value: unknown): Layer[] {
    if (!Array.isArray(value)) return [];
    return value.filter(
        (v): v is Layer => !!v && typeof v.n === 'string' && typeof v.title === 'string' && typeof v.text === 'string'
    );
}

const NS = 'certificatesPage.structures';

/** "How the floor is built": one block per Ter Hürne product line. Every block is in the HTML; tabs only show one. */
export async function FloorStructures({ bg }: { bg: 'white' | 'grey' }) {
    const t = await getTranslations();

    // Deploy guard: no copy, no block.
    const lines = STRUCTURE_LINES.filter((l) => t.has(`${NS}.lines.${l.key}.name`));
    if (lines.length === 0) return null;

    const block = (line: StructureLine) => {
        const base = `${NS}.lines.${line.key}`;
        const layers = asLayers(t.raw(`${base}.layers`));

        return (
            <Stack spacing={{ xs: 4, md: 5 }}>
                <Stack spacing={1.5}>
                    <Typography
                        variant="overline"
                        color="primary.main"
                        fontWeight={700}
                        sx={{ letterSpacing: '0.14em', lineHeight: 1.4 }}
                    >
                        {t(`${NS}.section.eyebrow`)}
                    </Typography>
                    <Typography variant="h3" component="h3" color="info.main" fontWeight={600}>
                        {t(`${base}.name`)}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={leadSx}>
                        {t(`${base}.summary`)}
                    </Typography>
                </Stack>

                <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Image
                            src={renderFiles[line.render]}
                            alt={t('certificatesPage.images.render')}
                            quality={90}
                            sizes="(min-width: 1200px) 560px, (min-width: 900px) 45vw, 100vw"
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <PhoneSlider
                            component="ol"
                            ariaLabel={t(`${base}.name`)}
                            columns={{ md: 1 }}
                            gap={{ xs: 3, md: 2.5 }}
                            items={layers.map((layer) => ({
                                key: layer.n,
                                node: (
                                    <Stack direction="row" spacing={2} alignItems="flex-start">
                                        <Box
                                            aria-hidden
                                            sx={{
                                                flexShrink: 0,
                                                width: 36,
                                                height: 36,
                                                borderRadius: '50%',
                                                bgcolor: 'primary.main',
                                                color: 'common.white',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontWeight: 700,
                                                fontSize: '0.9rem',
                                            }}
                                        >
                                            {layer.n}
                                        </Box>
                                        <Stack spacing={0.25}>
                                            <Typography variant="subtitle1" component="h4" fontWeight={600}>
                                                {layer.title}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {layer.text}
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                ),
                            }))}
                        />
                    </Grid>
                </Grid>

                <Stack direction="row" flexWrap="wrap" alignItems="flex-start" gap={{ xs: 3, md: 4 }}>
                    {line.pictograms.map((key) => (
                        <LogoImage key={key} src={pictogramFiles[key]} alt={t(`certificatesPage.pictograms.${key}`)} height={72} />
                    ))}
                </Stack>

                <Stack direction="row" flexWrap="wrap" alignItems="flex-start" gap={{ xs: 3, md: 4 }}>
                    {line.logos.map(({ file, caption }) => (
                        <Stack key={file} spacing={0.75} alignItems="center" sx={{ maxWidth: 150 }}>
                            <LogoImage src={logoFiles[file]} alt={t(`certificatesPage.logos.${file}`)} height={56} />
                            {caption && (
                                <Typography variant="caption" color="text.secondary" textAlign="center" sx={{ lineHeight: 1.3 }}>
                                    {t(`${NS}.captions.${caption}`)}
                                </Typography>
                            )}
                        </Stack>
                    ))}
                </Stack>

                {t.has(`${base}.note`) && (
                    <Typography variant="body2" color="text.secondary" sx={leadSx}>
                        {t(`${base}.note`)}
                    </Typography>
                )}
            </Stack>
        );
    };

    return (
        <Band bg={bg} id="structures">
            <Stack spacing={{ xs: 4, md: 6 }}>
                <Stack spacing={3}>
                    <BlogTitle component="h2">{t(`${NS}.section.title`)}</BlogTitle>
                    <Typography variant="body1" color="text.secondary" sx={leadSx}>
                        {t(`${NS}.section.intro`)}
                    </Typography>
                </Stack>
                <StructureTabs
                    ariaLabel={t(`${NS}.tabsLabel`)}
                    ids={lines.map((l) => l.key)}
                    labels={lines.map((l) => t(`${NS}.lines.${l.key}.name`))}
                    panels={lines.map((l) => block(l))}
                />
            </Stack>
        </Band>
    );
}
