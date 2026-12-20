'use client';

import { useCallback, useEffect, useState } from 'react';
import { Alert, Box, CircularProgress, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { loadPricingData, type PricingRow } from './actions';
import type { PricingSettings } from '@/lib/pricing/calculate';
import { PricingSettingsForm } from '@/components/admin/pricing/PricingSettingsForm';
import { PricingCostTable } from '@/components/admin/pricing/PricingCostTable';

export default function AdminPricingPage() {
    const t = useTranslations('admin.pricing');
    const [data, setData] = useState<{ settings: PricingSettings; rows: PricingRow[] } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [version, setVersion] = useState(0); // bumps after save so the form remounts with fresh values

    const load = useCallback(async () => {
        const token = await auth.currentUser?.getIdToken();
        const res = await loadPricingData(token ?? '');
        if (res.success) {
            setData({ settings: res.settings, rows: res.rows });
            setError(null);
            setVersion((n) => n + 1);
        } else {
            setError(t(`errors.${res.error}`));
        }
    }, [t]);

    useEffect(() => {
        // currentUser can be null for a moment after a page reload; wait for auth to settle.
        return onAuthStateChanged(auth, (user) => {
            if (user) load();
        });
    }, [load]);

    if (error) return <Alert severity="error">{error}</Alert>;
    if (!data) {
        return (
            <Box display="flex" justifyContent="center" pt={6}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Stack spacing={3}>
            <Typography variant="h5" fontWeight={600}>{t('title')}</Typography>
            <PricingSettingsForm key={version} settings={data.settings} onSaved={load} />
            <PricingCostTable rows={data.rows} onRecalculated={load} />
        </Stack>
    );
}
