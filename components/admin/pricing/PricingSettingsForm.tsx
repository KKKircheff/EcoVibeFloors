'use client';

import { useState } from 'react';
import { Alert, Button, CircularProgress, Paper, Snackbar, Stack, TextField, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import { useTranslations } from 'next-intl';
import { auth } from '@/lib/firebase';
import { savePricingSettingsAction } from '@/app/[locale]/admin/(protected)/pricing/actions';
import { pricingSettingsSchema, type PricingSettings } from '@/lib/pricing/calculate';
import type { CollectionType } from '@/types/products';

// Collections that can carry their own margin (the new Ter Hürne range).
const MARGIN_COLLECTIONS: CollectionType[] = ['parquet', 'spc', 'lvt', 'dureco', 'wall-panels', 'room-divider'];

interface Props {
    settings: PricingSettings;
    onSaved: () => void;
}

export function PricingSettingsForm({ settings, onSaved }: Props) {
    const t = useTranslations('admin.pricing');
    const tc = useTranslations('collections.names');
    const [v, setV] = useState({
        surchargePct: String(settings.surchargePct),
        vatPct: String(settings.vatPct),
        defaultMargin: String(settings.defaultMargin),
        m2: String(settings.transport.m2),
        piece: String(settings.transport.piece),
        pack: String(settings.transport.pack),
        dg_standard: String(settings.discountGroups.standard),
        dg_accessories: String(settings.discountGroups.accessories),
        dg_divisio: String(settings.discountGroups.divisio),
        ...Object.fromEntries(MARGIN_COLLECTIONS.map((c) => [`cm_${c}`, String(settings.categoryMargins[c] ?? '')])),
    } as Record<string, string>);
    const [pending, setPending] = useState(false);
    const [toast, setToast] = useState<{ severity: 'success' | 'error'; message: string } | null>(null);

    const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [key]: e.target.value });

    const handleSave = async () => {
        const categoryMargins: Record<string, number> = {};
        for (const c of MARGIN_COLLECTIONS) {
            if (v[`cm_${c}`].trim() !== '') categoryMargins[c] = Number(v[`cm_${c}`]);
        }
        const input: PricingSettings = {
            surchargePct: Number(v.surchargePct),
            vatPct: Number(v.vatPct),
            defaultMargin: Number(v.defaultMargin),
            categoryMargins,
            transport: { m2: Number(v.m2), piece: Number(v.piece), pack: Number(v.pack) },
            discountGroups: {
                standard: Number(v.dg_standard),
                accessories: Number(v.dg_accessories),
                divisio: Number(v.dg_divisio),
            },
        };
        // Quick local hint only; the server validates again.
        if (!pricingSettingsSchema.safeParse(input).success) {
            setToast({ severity: 'error', message: t('invalid') });
            return;
        }
        setPending(true);
        const token = await auth.currentUser?.getIdToken();
        const res = await savePricingSettingsAction(token ?? '', input);
        setPending(false);
        if (res.success) {
            setToast({ severity: 'success', message: t('saved') });
            onSaved();
        } else {
            setToast({ severity: 'error', message: t(`errors.${res.error}`) });
        }
    };

    const field = (key: string, label: string, helper?: string, step = '0.01') => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={key}>
            <TextField
                fullWidth
                size="small"
                type="number"
                label={label}
                helperText={helper}
                value={v[key]}
                onChange={set(key)}
                disabled={pending}
                slotProps={{ htmlInput: { step } }}
            />
        </Grid>
    );

    return (
        <Paper sx={{ p: 3 }}>
            <Stack spacing={3}>
                <Typography variant="h6" fontWeight={600}>{t('settingsTitle')}</Typography>
                <Grid container spacing={2}>
                    {field('surchargePct', t('surchargePct'), t('surchargeHelp'))}
                    {field('vatPct', t('vatPct'))}
                    {field('defaultMargin', t('defaultMargin'), t('marginHelp'))}
                    {field('m2', t('transportM2'), t('transportHelp'))}
                    {field('piece', t('transportPiece'), t('transportHelp'))}
                    {field('pack', t('transportPack'), t('transportHelp'))}
                </Grid>
                <Typography variant="subtitle2">{t('categoryMargins')}</Typography>
                <Grid container spacing={2}>
                    {MARGIN_COLLECTIONS.map((c) => field(`cm_${c}`, tc(c), t('marginBlank')))}
                </Grid>
                <Typography variant="subtitle2">{t('discountGroups')}</Typography>
                <Grid container spacing={2}>
                    {field('dg_standard', t('dgStandard'), t('dgHelp'), '0.1')}
                    {field('dg_accessories', t('dgAccessories'), t('dgHelp'), '0.1')}
                    {field('dg_divisio', t('dgDivisio'), t('dgHelp'), '0.1')}
                </Grid>
                <Stack direction="row">
                    <Button
                        variant="contained"
                        onClick={handleSave}
                        disabled={pending}
                        startIcon={pending ? <CircularProgress size={16} color="inherit" /> : undefined}
                    >
                        {t('save')}
                    </Button>
                </Stack>
            </Stack>
            <Snackbar
                open={!!toast}
                autoHideDuration={3000}
                onClose={() => setToast(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity={toast?.severity ?? 'success'} variant="filled" onClose={() => setToast(null)}>
                    {toast?.message}
                </Alert>
            </Snackbar>
        </Paper>
    );
}
