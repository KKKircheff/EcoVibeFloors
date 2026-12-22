import type { ReactNode } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Box, Grid } from '@mui/material';
import { borderRadius } from '@/lib/styles/borderRadius';

interface IllustrationSplitProps {
    image: StaticImageData;
    alt: string;
    imageSide?: 'left' | 'right';
    /** 'stretch' crops the picture to the height of the text column (used beside a stack of cards). */
    fit?: 'natural' | 'stretch';
    /** First picture on the page: load it first. */
    preload?: boolean;
    children: ReactNode;
}

/** Text (or cards) on one side, one illustration on the other. One column on a phone: text first. */
export function IllustrationSplit({
    image,
    alt,
    imageSide = 'right',
    fit = 'natural',
    preload = false,
    children,
}: IllustrationSplitProps) {
    const imageFirst = imageSide === 'left';
    const stretch = fit === 'stretch';
    const sizes = '(min-width: 1200px) 560px, (min-width: 900px) 45vw, 100vw';

    return (
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems={stretch ? 'stretch' : 'center'}>
            <Grid size={{ xs: 12, md: stretch ? 5 : 6 }} order={{ xs: 2, md: imageFirst ? 1 : 2 }}>
                {stretch ? (
                    <Box
                        position="relative"
                        sx={{ height: '100%', minHeight: { xs: 260, md: 420 }, borderRadius: borderRadius.no, overflow: 'hidden' }}
                    >
                        <Image src={image} alt={alt} fill quality={90} sizes={sizes} style={{ objectFit: 'cover' }} />
                    </Box>
                ) : (
                    <Image
                        src={image}
                        alt={alt}
                        quality={90}
                        sizes={sizes}
                        preload={preload}
                        style={{ width: '100%', height: 'auto', borderRadius: borderRadius.no, display: 'block' }}
                    />
                )}
            </Grid>
            <Grid size={{ xs: 12, md: stretch ? 7 : 6 }} order={{ xs: 1, md: imageFirst ? 2 : 1 }}>
                {children}
            </Grid>
        </Grid>
    );
}
