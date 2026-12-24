import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { ScrollBarRow } from '@/components/atoms/layout/ScrollBarRow';

export interface PhoneSliderItem {
    key: string;
    node: ReactNode;
}

interface PhoneSliderProps {
    items: PhoneSliderItem[];
    /** Names the list for screen readers (the list is focusable, so arrow keys scroll it). */
    ariaLabel: string;
    component?: 'ul' | 'ol';
    /** Columns from md up. The grid replaces the slider there, so desktop keeps its old layout. */
    columns: { md: number; lg?: number };
    /** MUI spacing units: xs = gap between swipe cards, md = grid gap. */
    gap: { xs: number; md: number };
}

/**
 * Swipe row on phones (below md), plain grid from md up. The cards are server-rendered; only the small bar is client code.
 * One card = the full row width, centered when it stops, so the first, middle and last card all sit in the middle.
 * The bar is our own (`ScrollBarRow`): iOS Safari shows no native bar, so without it iPhone visitors cannot see the row scrolls.
 * #anchor jumps work in the browser: they move every scroll parent, so a target card slides into view sideways.
 * One item is never a slider: it takes the full width and has no bar.
 */
export function PhoneSlider({ items, ariaLabel, component = 'ul', columns, gap }: PhoneSliderProps) {
    if (items.length === 0) return null;
    const single = items.length === 1;
    const lgColumns = columns.lg ?? columns.md;

    const listSx = {
        listStyle: 'none',
        m: 0,
        p: 0,
        display: { xs: 'flex', md: 'grid' },
        gridTemplateColumns: {
            md: `repeat(${columns.md}, minmax(0, 1fr))`,
            lg: `repeat(${lgColumns}, minmax(0, 1fr))`,
        },
        gap: { xs: gap.xs, md: gap.md },
        width: '100%',
        maxWidth: '100%',
        minWidth: 0,
    };

    const cards = items.map(({ key, node }) => (
        <Box
            component="li"
            key={key}
            sx={{
                flex: { xs: '0 0 100%', md: 'initial' },
                minWidth: 0,
                scrollSnapAlign: 'center',
                scrollSnapStop: 'always',
                display: 'flex',
                flexDirection: 'column',
                // The card fills the cell, so cards in one row have the same height.
                '& > *': { flexGrow: 1 },
            }}
        >
            {node}
        </Box>
    ));

    if (single) {
        return (
            <Box component={component} aria-label={ariaLabel} sx={listSx}>
                {cards}
            </Box>
        );
    }

    return (
        <ScrollBarRow
            component={component}
            ariaLabel={ariaLabel}
            barDisplay={{ xs: 'block', md: 'none' }}
            rowSx={{
                ...listSx,
                // Phone only: swipe row. md up: nothing scrolls.
                overflowX: { xs: 'auto', md: 'visible' },
                scrollSnapType: { xs: 'x mandatory', md: 'none' },
                overscrollBehaviorX: 'contain',
                '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.500', outlineOffset: 4 },
            }}
        >
            {cards}
        </ScrollBarRow>
    );
}
