import { Box, Stack } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import { LogoImage } from '@/components/atoms/media/LogoImage';
import { certificateMedia } from '@/components/organisms/certificates/certificateMedia';
import type { CertificateId } from '@/lib/products/certificates';

interface CertLogoWallProps {
    ids: readonly CertificateId[];
}

/** One calm row with the official logo of each certificate. Each logo jumps to its card. */
export async function CertLogoWall({ ids }: CertLogoWallProps) {
    const t = await getTranslations();

    return (
        <Stack
            direction="row"
            flexWrap="wrap"
            alignItems="center"
            justifyContent={{ xs: 'center', md: 'space-between' }}
            columnGap={{ xs: 2, md: 3 }}
            rowGap={{ xs: 3, md: 4 }}
            sx={{ bgcolor: 'common.white', px: { xs: 3, md: 6 }, py: { xs: 3, md: 4 } }}
        >
            {ids.map((id) => {
                const { logo, logoKey } = certificateMedia(id);
                if (!logo || !logoKey) return null;
                return (
                    <Box
                        key={id}
                        component="a"
                        href={`#${id}`}
                        sx={{
                            display: 'block',
                            lineHeight: 0,
                            p: 1,
                            outlineOffset: 2,
                            transition: 'opacity 0.2s',
                            '&:hover': { opacity: 0.75 },
                            '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main' },
                        }}
                    >
                        <LogoImage src={logo} alt={t(`certificatesPage.logos.${logoKey}`)} height={72} balanced />
                    </Box>
                );
            })}
        </Stack>
    );
}
