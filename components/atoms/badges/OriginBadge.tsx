import Image, { type StaticImageData } from 'next/image';
import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import type { ProductOrigin } from '@/types/products';
import madeInDeBg from '../../../public/images/badges/made-in-de-bg.svg';
import madeInDeEn from '../../../public/images/badges/made-in-de-en.svg';
import madeInNlBg from '../../../public/images/badges/made-in-nl-bg.svg';
import madeInNlEn from '../../../public/images/badges/made-in-nl-en.svg';

// The words are drawn inside the SVG, so each language needs its own file.
const BADGES: Record<ProductOrigin, Record<'bg' | 'en', StaticImageData>> = {
    de: { bg: madeInDeBg, en: madeInDeEn },
    nl: { bg: madeInNlBg, en: madeInNlEn },
};

const BADGE_HEIGHT = 36;

interface OriginBadgeProps {
    origin?: ProductOrigin;
    sx?: SxProps<Theme>;
}

/** Round "Made in Germany / the Netherlands" stamp. This is a factory claim. Nothing without an origin. */
export default function OriginBadge({ origin, sx }: OriginBadgeProps) {
    const t = useTranslations('products.originBadge');
    const locale = useLocale();
    if (!origin) return null;

    const badge = BADGES[origin][locale === 'bg' ? 'bg' : 'en'];

    return (
        <Box sx={[{ alignSelf: 'flex-start', width: 'fit-content', lineHeight: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}>
            {/* An SVG is already sharp at any size, so it skips the image loader. */}
            <Image
                src={badge}
                alt={t(origin)}
                height={BADGE_HEIGHT}
                width={Math.round((badge.width / badge.height) * BADGE_HEIGHT)}
                unoptimized
            />
        </Box>
    );
}
