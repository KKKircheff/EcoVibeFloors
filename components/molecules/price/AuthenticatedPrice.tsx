'use client';

import React from 'react';
import { Box, Typography, Skeleton, Stack } from '@mui/material';
import { useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/hooks';
import type { PriceUnit } from '@/types/products';

export interface AuthenticatedPriceProps {
    price: number;
    variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2';
    color?: string;
    fontWeight?: string | number;
    direction?: 'row' | 'column';
    // Set for the Ter Hürne range, where the unit differs (м² / бр. / пакет). Missing = as before.
    unit?: PriceUnit;
}

export function AuthenticatedPrice({
    price,
    variant = 'h6',
    color = 'primary.900',
    fontWeight = 'semibold',
    direction = 'column',
    unit
}: AuthenticatedPriceProps) {
    const { isAuthenticated, loading } = useAuth();
    const t = useTranslations('auth');
    const p = useTranslations('products');
    const router = useRouter();

    const handleSignInClick = () => {
        router.push('/auth');
    };

    const signedIn = (amount: string) => (
        <Stack direction={direction} spacing={direction === 'column' ? 0 : 1} alignItems={direction === 'column' ? 'flex-end' : 'baseline'}>
            <Typography
                variant={variant}
                color={color}
                fontWeight={fontWeight}
                fontFamily={'Montserrat'}
            >
                {p('price')}: {amount}{unit ? ` / ${p(`priceUnitShort.${unit}`)}` : ''}{' '}
            </Typography>
            <Typography
                component="span"
                variant='body2'
                color={color}
                sx={{ fontWeight: 500 }}
            >
                {p('vatIncluded')}
            </Typography>
        </Stack>
    );

    // The signed-in layout is the tallest state. While loading and when signed out, an invisible copy of it
    // (dummy zeros, never the real price) sits in the same grid cell, so the place keeps one height in all
    // three states and the page does not jump when the login check ends.
    return (
        <Box sx={{ display: 'grid', alignItems: 'start', '& > *': { gridArea: '1 / 1' } }}>
            {!isAuthenticated && (
                <Box aria-hidden="true" sx={{ visibility: 'hidden', pointerEvents: 'none' }}>
                    {signedIn('€00.00')}
                </Box>
            )}

            {loading ? (
                <Skeleton
                    variant="text"
                    width={120}
                    height={variant === 'h6' ? 32 : variant === 'h5' ? 36 : 28}
                    sx={{ bgcolor: 'grey.200' }}
                />
            ) : isAuthenticated ? (
                signedIn(`€${price.toFixed(2)}`)
            ) : (
                // Detail pages (column) keep the sign-in text at the right end beside the title, as before.
                <Stack
                    spacing={0.5}
                    alignItems="flex-start"
                    sx={{ justifySelf: { xs: 'start', sm: direction === 'column' ? 'end' : 'start' } }}
                >
                    <Typography
                        variant="body1"
                        color="primary.500"
                        fontWeight={'600'}
                        onClick={handleSignInClick}
                    >
                        {t('signInToViewPricing')}
                    </Typography>
                </Stack>
            )}
        </Box>
    );
}
