'use client';

import { Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import PrimaryActionButton from '@/components/atoms/buttons/PrimaryActionButton';
import { useRouter } from '@/i18n/navigation';

// Same number as the footer. Samples are not sent by post: the customer calls and a consultant visits with samples.
const SHOWROOM_PHONE = '+359876962484';

export function MobileShowroomCta() {
    const t = useTranslations('catalogue.showroom');
    const router = useRouter();

    return (
        <Stack spacing={3} alignItems="center" textAlign="center">
            <Typography variant="h4" component="h2" fontWeight={600}>
                {t('title')}
            </Typography>
            <Typography variant="body1" maxWidth="640px">
                {t('text')}
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <PrimaryActionButton href={`tel:${SHOWROOM_PHONE}`}>
                    {t('call')}
                </PrimaryActionButton>
                <PrimaryActionButton variant="outlined" onClick={() => router.push('/contact')}>
                    {t('contact')}
                </PrimaryActionButton>
            </Stack>
        </Stack>
    );
}
