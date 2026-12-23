import type { ReactNode } from 'react';
import { Box } from '@mui/material';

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

// 82% leaves about 15% of the next card visible, which tells the visitor the row can be swiped.
const CARD_WIDTH = '82%';

/**
 * CSS-only slider on phones (below md), plain grid from md up. No client code: the browser does the scrolling,
 * also for #anchor jumps, which move every scroll parent so a target card slides into view sideways.
 * One item is never a slider: it takes the full width.
 */
export function PhoneSlider({ items, ariaLabel, component = 'ul', columns, gap }: PhoneSliderProps) {
    if (items.length === 0) return null;
    const single = items.length === 1;
    const lgColumns = columns.lg ?? columns.md;

    return (
        <Box
            component={component}
            aria-label={ariaLabel}
            tabIndex={single ? undefined : 0}
            sx={{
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
                // Phone only: swipe row. md up: nothing scrolls.
                overflowX: { xs: single ? 'visible' : 'auto', md: 'visible' },
                scrollSnapType: { xs: single ? 'none' : 'x mandatory', md: 'none' },
                overscrollBehaviorX: 'contain',
                scrollbarWidth: 'thin',
                pb: { xs: single ? 0 : 1.5, md: 0 },
                '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.500', outlineOffset: 4 },
            }}
        >
            {items.map(({ key, node }) => (
                <Box
                    component="li"
                    key={key}
                    sx={{
                        flex: { xs: single ? '1 1 100%' : `0 0 ${CARD_WIDTH}`, md: 'initial' },
                        minWidth: 0,
                        scrollSnapAlign: 'start',
                        display: 'flex',
                        flexDirection: 'column',
                        // The card fills the cell, so cards in one row have the same height.
                        '& > *': { flexGrow: 1 },
                    }}
                >
                    {node}
                </Box>
            ))}
        </Box>
    );
}
