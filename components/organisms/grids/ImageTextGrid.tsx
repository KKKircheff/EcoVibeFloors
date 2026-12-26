import { Grid, Typography, Box, Stack } from '@mui/material';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import GrayActionButton from '@/components/atoms/buttons/GrayActionButton';
import PrimaryActionButton from '@/components/atoms/buttons/PrimaryActionButton';
import { caveat } from '@/lib/styles/theme';

interface ImageTextGridProps {
    title: string;
    text: string;
    // A full URL (Storage) or a file name under /images/home-page/.
    images: { large: string; small1: string; small2: string };
    button1: { text: string; route: string };
    button2: { text: string; route: string };
    mirror?: boolean;
}

// Named slots: `mirror` only changes the side, never which photo is large.
function imageSrc(src: string): string {
    return /^(https?:)?\//.test(src) ? src : `/images/home-page/${src}`;
}

// Between md and about 1600px the text column is narrow. Smaller sizes keep it close to the height of the photo.
const MID = '@media (min-width:900px) and (max-width:1199.95px)';
const WIDE = '@media (min-width:1200px) and (max-width:1599.95px)';
const titleSx = { [MID]: { fontSize: '2.25rem' }, [WIDE]: { fontSize: '2.75rem' } };
const textBoxSx = { [MID]: { padding: '16px 20px' }, [WIDE]: { padding: '16px 24px' } };
const buttonRowSx = { [MID]: { paddingTop: 0, paddingBottom: 0 }, [WIDE]: { paddingTop: 0, paddingBottom: 0 } };
const buttonSx = {
    width: '100%',
    [MID]: { fontSize: '0.9rem', padding: '10px 8px' },
    [WIDE]: { fontSize: '1rem', padding: '12px 12px' },
};
// The link stretches to the row and passes that on, so both buttons always have the same height.
const linkStyle = { textDecoration: 'none', flex: 1, display: 'flex' } as const;

export function ImageTextGrid({ title, text, images, button1, button2, mirror = true }: ImageTextGridProps) {

    const LargeImageSection = (
        <Grid size={{ xs: 12, md: 6 }} order={{ xs: 1, md: mirror ? 2 : 1 }}>
            {/* From md the photo fills its column (at least a square), so it ends level with the small photos. */}
            <Box sx={{ position: 'relative', width: '100%', height: { md: '100%' }, aspectRatio: '1' }}>
                <Image
                    src={imageSrc(images.large)}
                    alt={title}
                    loading='lazy'
                    fill
                    quality={90}
                    sizes="(min-width: 1200px) 50vw, (min-width: 900px) 62vw, 100vw"
                    style={{ objectFit: 'cover' }}
                />
            </Box>
        </Grid>
    );

    const TextAndSmallImagesSection = (
        <Grid size={{ xs: 12, md: 6 }} order={{ xs: 2, md: mirror ? 1 : 2 }} >
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box
                    sx={{
                        backgroundColor: 'info.50',
                        padding: { xs: 2.5, md: 4 },
                        py: 3,
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        ...textBoxSx,
                    }}
                >
                    <Stack
                        justifyContent="space-between"
                        spacing={2}

                        sx={{ p: 0, flex: 1 }}
                    >
                        <Typography variant="h1" component="h2" fontFamily={caveat.style.fontFamily} color='info.500' sx={titleSx}>
                            {title}
                        </Typography>
                        <Stack justifyContent="center" sx={{ flex: 1 }} >
                            <Typography variant="body1" sx={{ lineHeight: 1.6 }} pb={2}>
                                {text}
                            </Typography>
                        </Stack>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 3, md: 3 }} py={{ xs: 1, md: 1 }} sx={buttonRowSx}>
                            <Link href={button1.route} style={linkStyle}>
                                <GrayActionButton sx={buttonSx}>
                                    {button1.text}
                                </GrayActionButton>
                            </Link>

                            <Link href={button2.route} style={linkStyle}>
                                <PrimaryActionButton sx={buttonSx}>
                                    {button2.text}
                                </PrimaryActionButton>
                            </Link>

                        </Stack>
                    </Stack>
                </Box>

                <Grid container spacing={3} display={{ xs: 'none', md: 'flex' }} sx={{ mt: 3 }}>
                    <Grid size={6}>
                        <Box sx={{ position: 'relative', width: '100%', aspectRatio: '1' }}>
                            <Image
                                src={imageSrc(images.small1)}
                                alt={`${title} – 2`}
                                loading='lazy'
                                fill
                                sizes="(min-width: 900px) 25vw, 1px"
                                style={{ objectFit: 'cover' }}
                            />
                        </Box>
                    </Grid>
                    <Grid size={6}>
                        <Box sx={{ position: 'relative', width: '100%', aspectRatio: '1' }}>
                            <Image
                                src={imageSrc(images.small2)}
                                alt={`${title} – 3`}
                                loading='lazy'
                                fill
                                sizes="(min-width: 900px) 25vw, 1px"
                                style={{ objectFit: 'cover' }}
                            />
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </Grid>
    );

    return (
        <Grid container spacing={3} py={{ xs: 1, md: 6 }}>
            {LargeImageSection}
            {TextAndSmallImagesSection}
        </Grid>
    );
}