import React, { ReactNode } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { caveat } from '@/lib/styles/theme';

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
    href,
}: FeatureIconCardProps) {

    const card = (
        <Stack justifyContent={'center'} alignItems={'center'}>
            <Typography
                gutterBottom textAlign={'center'}
                sx={{
                    color: `${iconColor}.500`,
                }}>

                {icon}
            </Typography>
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
