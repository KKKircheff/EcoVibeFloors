'use client';

import { useState } from 'react';
import {
    Alert,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Paper,
    Snackbar,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
} from '@mui/material';
import { WarningAmber as WarningIcon } from '@mui/icons-material';
import { useTranslations } from 'next-intl';
import { auth } from '@/lib/firebase';
import { recalculatePricesAction, type PricingRow } from '@/app/[locale]/admin/(protected)/pricing/actions';

interface Props {
    rows: PricingRow[];
    onRecalculated: () => void;
}

const eur = (n: number | null) => (n === null ? '—' : `€${n.toFixed(2)}`);

export function PricingCostTable({ rows, onRecalculated }: Props) {
    const t = useTranslations('admin.pricing');
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [pending, setPending] = useState(false);
    const [toast, setToast] = useState<{ severity: 'success' | 'error'; message: string } | null>(null);

    const changeCount = rows.filter((r) => r.calculatedPrice !== null && r.calculatedPrice !== r.currentPrice).length;

    const handleConfirm = async () => {
        setPending(true);
        const token = await auth.currentUser?.getIdToken();
        const res = await recalculatePricesAction(token ?? '');
        setPending(false);
        setConfirmOpen(false);
        if (res.success) {
            setToast({ severity: 'success', message: t('recalculated', { count: res.updated }) });
            onRecalculated();
        } else {
            setToast({ severity: 'error', message: t(`errors.${res.error}`) });
        }
    };

    return (
        <Paper sx={{ p: 3 }}>
            <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight={600}>{t('costsTitle')}</Typography>
                    <Button variant="contained" onClick={() => setConfirmOpen(true)} disabled={rows.length === 0}>
                        {t('recalculate')}
                    </Button>
                </Stack>

                {rows.length === 0 ? (
                    <Typography color="text.secondary">{t('empty')}</Typography>
                ) : (
                    <TableContainer>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>{t('colProduct')}</TableCell>
                                    <TableCell>{t('colSku')}</TableCell>
                                    <TableCell>{t('colUnit')}</TableCell>
                                    <TableCell align="right">{t('colNet')}</TableCell>
                                    <TableCell align="right">{t('colRrp')}</TableCell>
                                    <TableCell align="right">{t('colCurrent')}</TableCell>
                                    <TableCell align="right">{t('colCalculated')}</TableCell>
                                    <TableCell />
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {rows.map((r) => (
                                    <TableRow key={r.slug}>
                                        <TableCell>{r.productName ?? <em>{t('noProduct')}</em>}</TableCell>
                                        <TableCell>{r.sku}</TableCell>
                                        <TableCell>{r.priceUnit}</TableCell>
                                        <TableCell align="right">{eur(r.net)}</TableCell>
                                        <TableCell align="right">{eur(r.rrp)}</TableCell>
                                        <TableCell align="right">{eur(r.currentPrice)}</TableCell>
                                        <TableCell align="right">{eur(r.calculatedPrice)}</TableCell>
                                        <TableCell>
                                            {r.warning && (
                                                <Tooltip title={t('rrpWarning')}>
                                                    <WarningIcon color="warning" fontSize="small" />
                                                </Tooltip>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Stack>

            <Dialog open={confirmOpen} onClose={() => !pending && setConfirmOpen(false)} maxWidth="xs" fullWidth>
                <DialogTitle>{t('confirmTitle')}</DialogTitle>
                <DialogContent>
                    <DialogContentText>{t('confirmText', { count: changeCount })}</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirmOpen(false)} disabled={pending}>{t('cancel')}</Button>
                    <Button
                        variant="contained"
                        onClick={handleConfirm}
                        disabled={pending}
                        startIcon={pending ? <CircularProgress size={16} color="inherit" /> : undefined}
                    >
                        {t('confirm')}
                    </Button>
                </DialogActions>
            </Dialog>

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
