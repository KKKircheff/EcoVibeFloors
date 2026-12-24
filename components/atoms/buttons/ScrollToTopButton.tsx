'use client';

import { Fab, useScrollTrigger, Zoom } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useTranslations } from 'next-intl';

/** Sits just above the chat button (48 px on phones, 56 px from md; 24 px page edge + 16 px gap). Same colour as chat (founder's choice). */
export function ScrollToTopButton() {
    const t = useTranslations();
    const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 600 });

    const handleClick = () => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
    };

    return (
        <Zoom in={scrolled} unmountOnExit>
            <Fab
                color="primary"
                aria-label={t('scrollToTop')}
                onClick={handleClick}
                sx={{
                    position: 'fixed',
                    // 24 px page edge + chat button (48 px phone, 56 px md+) + 16 px gap.
                    bottom: { xs: 88, md: 96 },
                    right: 24,
                    zIndex: 1000,
                    width: { xs: 48, md: 56 },
                    height: { xs: 48, md: 56 },
                }}
            >
                <KeyboardArrowUpIcon />
            </Fab>
        </Zoom>
    );
}
