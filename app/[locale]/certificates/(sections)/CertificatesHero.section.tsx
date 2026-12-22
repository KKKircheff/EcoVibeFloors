import { Stack, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';
import PrimaryActionButton from '@/components/atoms/buttons/PrimaryActionButton';
import GrayActionButton from '@/components/atoms/buttons/GrayActionButton';
import sunsetDining from '../../../../public/images/ter-hurne/photos/sunset-dining.webp';
import { Band } from './Band.section';
import { IllustrationSplit } from './IllustrationSplit.section';
import { leadSx } from './textStyles';

interface CertificatesHeroProps {
    certCount: number;
    techCount: number;
}

export async function CertificatesHero({ certCount, techCount }: CertificatesHeroProps) {
    const t = await getTranslations();

    return (
        <Band bg="white">
            <IllustrationSplit image={sunsetDining} alt={t('certificatesPage.images.sunsetDining')} fit="stretch" preload>
                <Stack>
                    <Breadcrumb
                        items={[
                            { label: t('breadcrumb.home'), href: '/' },
                            { label: t('certificatesPage.breadcrumb') },
                        ]}
                    />
                    <Typography
                        variant="h1"
                        component="h1"
                        fontWeight={600}
                        color="info.main"
                        sx={{ fontSize: { xs: '2.6rem', md: '3.4rem' }, pb: 2 }}
                    >
                        {t('certificatesPage.hero.title')}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ ...leadSx, pb: 4 }}>
                        {t('certificatesPage.hero.intro')}
                    </Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                        <PrimaryActionButton href="#certificates-part">
                            {t('certificatesPage.hero.certButton', { count: certCount })}
                        </PrimaryActionButton>
                        <GrayActionButton href="#technologies-part">
                            {t('certificatesPage.hero.techButton', { count: techCount })}
                        </GrayActionButton>
                    </Stack>
                </Stack>
            </IllustrationSplit>
        </Band>
    );
}
