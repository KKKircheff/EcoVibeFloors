'use client';

import React from 'react';
import { Box, Typography, Skeleton, Stack } from '@mui/material';
import { useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/hooks';

export interface OakDualPriceProps {
    basePrice: number;
    isFinished: boolean;
    variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2';
    color?: string;
    fontWeight?: string | number;
}

const FINISHING_COST = 5; // €5 finishing service cost

export function OakDualPrice({
    basePrice,
    isFinished,
    variant = 'h6',
    color = 'primary.900',
    fontWeight = 'semibold',
}: OakDualPriceProps) {
    const { isAuthenticated, loading } = useAuth();
    const t = useTranslations('auth');
    const p = useTranslations('products');
    const router = useRouter();

    const handleSignInClick = () => {
        router.push('/auth');
    };

    // For pre-finished products, basePrice is already the final price.
    // For unfinished products, basePrice is the unfinished price and finishing costs extra.
    const unfinishedPrice = basePrice;
    const finishedPrice = isFinished ? basePrice : basePrice + FINISHING_COST;

    const signedIn = (finished: string, unfinished: string) => (
        <Stack spacing={0.5}>
            {/* Finished Price - Always shown */}
            <Typography
                variant={variant}
                color={color}
                fontWeight={fontWeight}
                fontFamily={'Montserrat'}
                textAlign={'right'}
            >
                {p('priceFinished')}: {finished}{' '}
            </Typography>

            {/* Unfinished Price - Only for unfinished products */}
            {!isFinished && (
                <Typography
                    variant={variant}
                    color={color}
                    fontWeight={fontWeight}
                    fontFamily={'Montserrat'}
                    textAlign={'right'}
                >
                    {p('priceUnfinished')}: {unfinished}{' '}
                </Typography>
            )}
            <Typography
                component="span"
                variant='body2'
                color={color}
                textAlign={'right'}
                sx={{ fontWeight: 500 }}
            >
                {p('vatIncluded')}
            </Typography>
        </Stack>
    );

    // Same idea as AuthenticatedPrice: an invisible signed-in copy (dummy zeros) holds the height in the loading
    // and signed-out states, so nothing jumps when the login check ends. The copy has the real number of lines
    // (two price lines for unfinished oak), so the reserved height is right for each product.
    return (
        <Box sx={{ display: 'grid', alignItems: 'start', '& > *': { gridArea: '1 / 1' } }}>
            {!isAuthenticated && (
                <Box aria-hidden="true" sx={{ visibility: 'hidden', pointerEvents: 'none' }}>
                    {signedIn('€00.00', '€00.00')}
                </Box>
            )}

            {loading ? (
                <Skeleton
                    variant="text"
                    width={200}
                    height={variant === 'h6' ? 32 : variant === 'h5' ? 36 : variant === 'h4' ? 42 : 28}
                    sx={{ bgcolor: 'grey.200' }}
                />
            ) : isAuthenticated ? (
                signedIn(`€${finishedPrice.toFixed(2)}`, `€${unfinishedPrice.toFixed(2)}`)
            ) : (
                <Stack spacing={0.5} alignItems="flex-start" sx={{ justifySelf: { xs: 'start', sm: 'end' } }}>
                    <Typography
                        variant="body1"
                        color="primary.500"
                        fontWeight={'500'}
                        onClick={handleSignInClick}
                    >
                        {t('signInToViewPricing')}
                    </Typography>
                </Stack>
            )}
        </Box>
    );
}
