'use client';

import { useEffect, useRef } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';

interface ScrollBarRowProps {
    children: ReactNode;
    component?: 'div' | 'ul' | 'ol';
    /** Styles of the scrolling row itself (layout, overflow, snap). */
    rowSx?: SxProps<Theme>;
    /** Names the row for screen readers. */
    ariaLabel: string;
    /** Scrollable rows must take focus, so arrow keys scroll them (Safari does not focus them by itself). */
    tabIndex?: number;
    /** `display` of the bar, e.g. `{ xs: 'block', md: 'none' }` for a phone-only bar. */
    barDisplay?: string | Record<string, string>;
}

const TOUCH_HEIGHT = 24;
const LINE_HEIGHT = 8;
const MIN_THUMB = 24;

/**
 * Scrolling row with its own always-visible bar. iOS Safari ignores `::-webkit-scrollbar` and hides the native bar,
 * so the bar is drawn here. The native bar is hidden, so there are never two.
 * The bar place is in the server HTML (hidden, same height), so the page does not jump when it appears.
 * Thumb moves are written straight to the DOM: no React render on every scroll frame.
 */
export function ScrollBarRow({
    children,
    component = 'div',
    rowSx,
    ariaLabel,
    tabIndex = 0,
    barDisplay = 'block',
}: ScrollBarRowProps) {
    const rowRef = useRef<HTMLElement | null>(null);
    const barRef = useRef<HTMLDivElement | null>(null);
    const trackRef = useRef<HTMLDivElement | null>(null);
    const thumbRef = useRef<HTMLDivElement | null>(null);
    const drag = useRef<{ startX: number; startScroll: number } | null>(null);

    useEffect(() => {
        const row = rowRef.current;
        if (!row) return;
        let frame = 0;

        const update = () => {
            frame = 0;
            const bar = barRef.current;
            const track = trackRef.current;
            const thumb = thumbRef.current;
            if (!bar || !track || !thumb) return;
            const { scrollWidth, clientWidth, scrollLeft } = row;
            const overflows = scrollWidth > clientWidth + 1;
            bar.style.visibility = overflows ? 'visible' : 'hidden';
            if (!overflows) return;
            const trackWidth = track.clientWidth;
            const thumbWidth = Math.max(MIN_THUMB, (trackWidth * clientWidth) / scrollWidth);
            const maxScroll = scrollWidth - clientWidth;
            const x = (trackWidth - thumbWidth) * Math.min(1, Math.max(0, scrollLeft / maxScroll));
            thumb.style.width = `${thumbWidth}px`;
            thumb.style.transform = `translateX(${x}px)`;
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        row.addEventListener('scroll', schedule, { passive: true });
        // Row size changes (resize, rotation) and late images change the scroll width.
        const observer = new ResizeObserver(schedule);
        observer.observe(row);
        Array.from(row.children).forEach((child) => observer.observe(child));
        update();

        return () => {
            row.removeEventListener('scroll', schedule);
            observer.disconnect();
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    const metrics = () => {
        const row = rowRef.current;
        const track = trackRef.current;
        const thumb = thumbRef.current;
        if (!row || !track || !thumb) return null;
        const trackRect = track.getBoundingClientRect();
        const thumbRect = thumb.getBoundingClientRect();
        return {
            row,
            trackRect,
            thumbRect,
            maxScroll: row.scrollWidth - row.clientWidth,
            travel: Math.max(1, trackRect.width - thumbRect.width),
        };
    };

    // Handlers sit on the whole 24 px touch area, not on the thin line.
    const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        const m = metrics();
        if (!m || m.maxScroll <= 0) return;
        const onThumb = event.clientX >= m.thumbRect.left && event.clientX <= m.thumbRect.right;
        if (onThumb) {
            drag.current = { startX: event.clientX, startScroll: m.row.scrollLeft };
            event.currentTarget.setPointerCapture(event.pointerId);
            // Snap would fight the drag; it comes back on release and settles on the nearest card.
            m.row.style.scrollSnapType = 'none';
            return;
        }
        const wanted = event.clientX - m.trackRect.left - m.thumbRect.width / 2;
        const left = Math.min(m.maxScroll, Math.max(0, (wanted / m.travel) * m.maxScroll));
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        m.row.scrollTo({ left, behavior: reduceMotion ? 'instant' : 'smooth' });
    };

    const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!drag.current) return;
        const m = metrics();
        if (!m) return;
        const dx = event.clientX - drag.current.startX;
        m.row.scrollLeft = drag.current.startScroll + (dx * m.maxScroll) / m.travel;
    };

    const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!drag.current) return;
        drag.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        if (rowRef.current) rowRef.current.style.scrollSnapType = '';
    };

    const extraRowSx = Array.isArray(rowSx) ? rowSx : [rowSx];

    return (
        <Box sx={{ width: '100%', minWidth: 0 }}>
            <Box
                component={component}
                ref={rowRef}
                aria-label={ariaLabel}
                tabIndex={tabIndex}
                sx={[
                    {
                        overflowX: 'auto',
                        scrollbarWidth: 'none',
                        '&::-webkit-scrollbar': { display: 'none' },
                    },
                    ...extraRowSx,
                ]}
            >
                {children}
            </Box>
            <Box
                ref={barRef}
                aria-hidden="true"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                sx={{
                    display: barDisplay,
                    visibility: 'hidden',
                    position: 'relative',
                    height: TOUCH_HEIGHT,
                    mt: 1,
                    cursor: 'pointer',
                    // Sideways drags are ours, vertical swipes still scroll the page.
                    touchAction: 'pan-y',
                    userSelect: 'none',
                }}
            >
                <Box
                    ref={trackRef}
                    sx={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        top: (TOUCH_HEIGHT - LINE_HEIGHT) / 2,
                        height: LINE_HEIGHT,
                        borderRadius: 999,
                        bgcolor: 'grey.200',
                        overflow: 'hidden',
                    }}
                >
                    <Box
                        ref={thumbRef}
                        sx={{ height: '100%', width: MIN_THUMB, borderRadius: 999, bgcolor: 'primary.main' }}
                    />
                </Box>
            </Box>
        </Box>
    );
}
