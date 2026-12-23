import React, { ReactNode } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { caveat } from '@/lib/styles/theme';
import { LINE_ICON_SIZE } from '@/lib/styles/iconStroke';

export interface FeatureIconCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    iconColor?: 'primary' | 'secondary';
    iconSize?: number;
    // Same-page jump (for example '#group-air'): the whole card becomes one link.
    href?: string;
}

export function FeatureIconCard({
    icon,
    title,
    description,
    iconColor = 'primary',
    iconSize,
    href,
}: FeatureIconCardProps) {

    const card = (
        // flex-start: inside a stretched slider cell, "center" would push short cards down and misalign the titles in a row.
        <Stack justifyContent={'flex-start'} alignItems={'center'}>
            {/* Fixed-height box: icons of different heights would push the titles in one row out of line. */}
            <Box
                aria-hidden
                sx={{
                    height: iconSize ?? LINE_ICON_SIZE,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    lineHeight: 0,
                    mb: 0.7,
                    color: `${iconColor}.500`,
                }}>
                {icon}
            </Box>
            <Typography variant="h2" component="h3" textAlign={'center'} fontFamily={caveat.style.fontFamily} color='info.500' pb={{ xs: 1, md: 2 }}>
                {title}
            </Typography>
            <Typography variant="subtitle2" color="text.secondary" textAlign={'center'}>
                {description}
            </Typography>
        </Stack>
    );

    if (!href) return card;

    return (
        <Box
            component="a"
            href={href}
            sx={{
                display: 'block',
                height: '100%',
                color: 'inherit',
                textDecoration: 'none',
                '&:hover h3, &:focus-visible h3': { color: 'primary.700' },
                '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.500', outlineOffset: 8 },
            }}
        >
            {card}
        </Box>
    );
}
