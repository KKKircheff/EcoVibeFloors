import Image from 'next/image';
import { Box, Stack, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { useTranslations } from 'next-intl';
import { borderRadius } from '@/lib/styles/borderRadius';
import type { ProductOrigin } from '@/types/products';

// The founder will design flag PNGs. Put a path here (e.g. de: '/badges/de.png') and the PNG
// replaces the drawn stripes. This is the only place to change.
const FLAG_IMAGES: Partial<Record<ProductOrigin, string>> = {};

const FLAG_STRIPES: Record<ProductOrigin, string> = {
    de: 'linear-gradient(#000 0 33.3%, #d00 33.3% 66.6%, #ffce00 66.6%)',
    nl: 'linear-gradient(#ae1c28 0 33.3%, #fff 33.3% 66.6%, #21468b 66.6%)',
};

interface OriginBadgeProps {
    origin?: ProductOrigin;
    sx?: SxProps<Theme>;
}

/** Small "German / Dutch quality" sticker. Marketing text, not a factory claim. Nothing without an origin. */
export default function OriginBadge({ origin, sx }: OriginBadgeProps) {
    const t = useTranslations('products.originBadge');
    if (!origin) return null;

    const flagImage = FLAG_IMAGES[origin];

    return (
        <Stack
            direction="row"
            alignItems="center"
            spacing={0.75}
            sx={[
                {
                    alignSelf: 'flex-start',
                    width: 'fit-content',
                    px: 1,
                    py: 0.5,
                    bgcolor: 'rgba(255,255,255,0.9)',
                    borderRadius: borderRadius.sm,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
        >
            {flagImage ? (
                <Image src={flagImage} alt="" width={18} height={12} />
            ) : (
                <Box
                    aria-hidden
                    sx={{
                        width: 18,
                        height: 12,
                        borderRadius: '1px',
                        border: '1px solid rgba(0,0,0,0.2)',
                        background: FLAG_STRIPES[origin],
                    }}
                />
            )}
            <Typography variant="caption" fontWeight={600} color="text.primary" lineHeight={1.2}>
                {t(origin)}
            </Typography>
        </Stack>
    );
}
