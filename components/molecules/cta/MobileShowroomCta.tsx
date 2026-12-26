'use client';

import { Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import PrimaryActionButton from '@/components/atoms/buttons/PrimaryActionButton';
import { useRouter } from '@/i18n/navigation';

// Same number as the footer. We do not send samples by post: the customer calls and a consultant visits with samples.
const SHOWROOM_PHONE = '+359876962484';

interface MobileShowroomCtaProps {
    // Smaller, left-aligned version that sits next to a form button.
    compact?: boolean;
}

export function MobileShowroomCta({ compact = false }: MobileShowroomCtaProps) {
    const t = useTranslations('catalogue.showroom');
    const router = useRouter();

    return (
        <Stack
            spacing={compact ? 1.5 : 3}
            alignItems={compact ? 'flex-start' : 'center'}
            textAlign={compact ? 'left' : 'center'}
            // Full width on phones also inside parents that center their children.
            sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
            <Typography variant={compact ? 'h6' : 'h4'} component="h2" fontWeight={600}>
                {t('title')}
            </Typography>
            <Typography variant="body1" maxWidth="640px">
                {t('text')}
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ width: { xs: '100%', sm: 'auto' } }}>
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
