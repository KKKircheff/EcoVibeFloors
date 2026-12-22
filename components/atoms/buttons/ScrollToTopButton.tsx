'use client';

import { Fab, useScrollTrigger, Zoom } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useTranslations } from 'next-intl';

/** Sits just above the chat button (56 px button + 24 px page edge + 16 px gap). Light, so chat stays the main one. */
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
                aria-label={t('scrollToTop')}
                onClick={handleClick}
                sx={{
                    position: 'fixed',
                    bottom: 96,
                    right: 24,
                    zIndex: 1000,
                    bgcolor: 'background.paper',
                    color: 'primary.main',
                    '&:hover': { bgcolor: 'grey.100' },
                }}
            >
                <KeyboardArrowUpIcon />
            </Fab>
        </Zoom>
    );
}
