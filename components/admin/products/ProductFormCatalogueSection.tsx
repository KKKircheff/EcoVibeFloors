'use client';

import { Stack, TextField, MenuItem, Typography, Divider } from '@mui/material';
import { Control, Controller } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import { ProductFormValues } from './ProductForm';

interface Props {
    control: Control<ProductFormValues>;
}

type SelectFieldName = 'brand' | 'origin' | 'priceUnit';
type TextFieldName = 'productLine' | 'series' | 'designFamily';

export function ProductFormCatalogueSection({ control }: Props) {
    const t = useTranslations('admin.form');

    // '' means "not set": the form turns it into an omitted field (create) or a deleted field (edit)
    const selects: { name: SelectFieldName; label: string; options: { value: string; label: string }[] }[] = [
        {
            name: 'brand',
            label: t('brand'),
            options: [
                { value: 'ter-hurne', label: t('brands.terHurne') },
                { value: 'dig', label: t('brands.dig') },
                { value: 'hywood', label: t('brands.hywood') },
            ],
        },
        {
            name: 'origin',
            label: t('origin'),
            options: [
                { value: 'nl', label: t('origins.nl') },
                { value: 'de', label: t('origins.de') },
            ],
        },
        {
            name: 'priceUnit',
            label: t('priceUnit'),
            options: [
                { value: 'm2', label: t('priceUnits.m2') },
                { value: 'piece', label: t('priceUnits.piece') },
                { value: 'pack', label: t('priceUnits.pack') },
            ],
        },
    ];

    const texts: { name: TextFieldName; label: string; help: string }[] = [
        { name: 'productLine', label: t('productLine'), help: t('productLineHelp') },
        { name: 'series', label: t('series'), help: t('seriesHelp') },
        { name: 'designFamily', label: t('designFamily'), help: t('designFamilyHelp') },
    ];

    return (
        <Stack spacing={3}>
            <Typography variant="subtitle1" fontWeight={600}>{t('catalogue')}</Typography>
            <Divider />

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                {selects.map((s) => (
                    <Controller
                        key={s.name}
                        name={s.name}
                        control={control}
                        render={({ field }) => (
                            <TextField {...field} select label={s.label} size="small" fullWidth>
                                <MenuItem value="">{t('notSet')}</MenuItem>
                                {s.options.map((o) => (
                                    <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
                                ))}
                                {/* An old doc (e.g. brand 'floer') may hold a value that is no longer offered: show it as plain text so the form still opens. */}
                                {field.value && !s.options.some((o) => o.value === field.value) && (
                                    <MenuItem value={field.value}>{String(field.value)}</MenuItem>
                                )}
                            </TextField>
                        )}
                    />
                ))}
            </Stack>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                {texts.map((x) => (
                    <Controller
                        key={x.name}
                        name={x.name}
                        control={control}
                        render={({ field }) => (
                            <TextField {...field} label={x.label} helperText={x.help} size="small" fullWidth />
                        )}
                    />
                ))}
            </Stack>
        </Stack>
    );
}
