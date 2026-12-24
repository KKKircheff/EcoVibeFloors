import Image from 'next/image';
import { Box, Grid, Stack, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import { LogoImage } from '@/components/atoms/media/LogoImage';
import { BlogTitle } from '@/components/atoms/typography/BlogTitle';
import { STRUCTURE_LINES, type StructureLine } from '@/components/organisms/certificates/structureMedia';
import { logoFiles, renderFiles } from '@/components/organisms/certificates/thMedia';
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

function asTexts(value: unknown): string[] {
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
}

const NS = 'certificatesPage.structures';

const LOGO_AREA_HEIGHT = 64;

const listSx = { listStyle: 'none', m: 0, p: 0 } as const;

const numberSx = {
    borderRadius: '50%',
    bgcolor: 'primary.main',
    color: 'common.white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    lineHeight: 1,
} as const;

function SmallTitle({ children }: { children: string }) {
    return (
        <Typography variant="subtitle1" component="h4" color="info.main" fontWeight={700}>
            {children}
        </Typography>
    );
}

/** "How the floor is built": one block per Ter Hürne product line. Every block is in the HTML; tabs only show one. */
export async function FloorStructures({ bg }: { bg: 'white' | 'grey' }) {
    const t = await getTranslations();

    // Deploy guard: no copy, no block.
    const lines = STRUCTURE_LINES.filter((l) => t.has(`${NS}.lines.${l.key}.name`));
    if (lines.length === 0) return null;

    const block = (line: StructureLine) => {
        const base = `${NS}.lines.${line.key}`;
        const layers = asLayers(t.raw(`${base}.layers`));
        const properties = t.has(`${base}.properties`) ? asTexts(t.raw(`${base}.properties`)) : [];
        // A point without a layer in the text would be a number with no explanation.
        const points = line.points.filter((p) => layers.some((l) => l.n === p.n));

        return (
            <Stack spacing={{ xs: 4, md: 5 }}>
                <Stack spacing={1.5}>
                    <Typography variant="h3" component="h3" color="info.main" fontWeight={600}>
                        {t(`${base}.name`)}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={leadSx}>
                        {t(`${base}.summary`)}
                    </Typography>
                </Stack>

                <Grid container spacing={{ xs: 3, md: 8 }} alignItems="center">
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box position="relative">
                            <Image
                                src={renderFiles[line.render]}
                                alt={t('certificatesPage.images.render')}
                                quality={90}
                                sizes="(min-width: 1200px) 560px, (min-width: 900px) 45vw, 100vw"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                            {points.map((p) => (
                                <Box
                                    key={p.n}
                                    aria-hidden
                                    data-point={p.n}
                                    sx={{
                                        ...numberSx,
                                        position: 'absolute',
                                        left: `${p.left}%`,
                                        top: `${p.top}%`,
                                        transform: 'translate(-50%, -50%)',
                                        width: { xs: 24, md: 32 },
                                        height: { xs: 24, md: 32 },
                                        fontSize: { xs: '0.7rem', md: '0.875rem' },
                                        outline: '2px solid',
                                        outlineColor: 'common.white',
                                    }}
                                >
                                    {p.n}
                                </Box>
                            ))}
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        {/* role="list": Safari drops list meaning when the markers are removed. */}
                        <Stack component="ol" role="list" spacing={2} sx={listSx}>
                            {layers.map((layer) => (
                                <Stack key={layer.n} component="li" direction="row" spacing={1.5} alignItems="flex-start">
                                    <Box sx={{ ...numberSx, flexShrink: 0, width: 28, height: 28, fontSize: '0.8rem' }}>{layer.n}</Box>
                                    <Stack spacing={0.25}>
                                        <Typography variant="subtitle1" component="h4" fontWeight={600}>
                                            {layer.title}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {layer.text}
                                        </Typography>
                                    </Stack>
                                </Stack>
                            ))}
                        </Stack>
                    </Grid>
                </Grid>

                {properties.length > 0 && (
                    <Stack spacing={1.5}>
                        <SmallTitle>{t(`${NS}.glanceTitle`)}</SmallTitle>
                        <Box
                            component="ul"
                            sx={{
                                m: 0,
                                pl: 2.5,
                                display: 'grid',
                                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                                columnGap: 4,
                                rowGap: 0.75,
                                '& li::marker': { color: 'primary.main' },
                            }}
                        >
                            {properties.map((text) => (
                                <Typography key={text} component="li" variant="body2">
                                    {text}
                                </Typography>
                            ))}
                        </Box>
                    </Stack>
                )}

                <Stack spacing={2}>
                    <SmallTitle>{t(`${NS}.marksTitle`)}</SmallTitle>
                    <Box
                        component="ul"
                        sx={{
                            ...listSx,
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: 'repeat(3, minmax(0, 1fr))',
                                sm: 'repeat(4, minmax(0, 1fr))',
                                lg: 'repeat(8, minmax(0, 1fr))',
                            },
                            gap: { xs: 2, md: 3 },
                            alignItems: 'start',
                        }}
                    >
                        {line.logos.map(({ file, caption }) => (
                            <Stack key={file} component="li" spacing={0.75} alignItems="center">
                                <Stack height={LOGO_AREA_HEIGHT} width="100%" alignItems="center" justifyContent="center">
                                    <LogoImage
                                        src={logoFiles[file]}
                                        alt={t(`certificatesPage.logos.${file}`)}
                                        height={LOGO_AREA_HEIGHT}
                                        balanced
                                    />
                                </Stack>
                                {caption && (
                                    <Typography variant="caption" color="text.secondary" textAlign="center" sx={{ lineHeight: 1.3 }}>
                                        {t(`${NS}.captions.${caption}`)}
                                    </Typography>
                                )}
                            </Stack>
                        ))}
                    </Box>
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
                    labels={lines.map((l) => t(t.has(`${NS}.lines.${l.key}.short`) ? `${NS}.lines.${l.key}.short` : `${NS}.lines.${l.key}.name`))}
                    panels={lines.map((l) => block(l))}
                />
            </Stack>
        </Band>
    );
}
