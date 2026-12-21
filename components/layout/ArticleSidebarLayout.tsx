import { alpha, Box, Stack } from '@mui/material';
import type { ReactNode } from 'react';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import { palette } from '@/lib/styles/pallete';
import { borderRadius } from '@/lib/styles/borderRadius';

const sidebarBg = alpha(palette.info[50], 0.4);

interface ArticleSidebarLayoutProps {
    /** Sits inside the same width wrapper, above the two columns. */
    header?: ReactNode;
    main: ReactNode;
    sidebar: ReactNode;
    /** Band under the two columns (for example a call-to-action). */
    children?: ReactNode;
}

/**
 * Reading layout shared by blog articles and /certificates:
 * article column (65%) + sticky side card (35%) on desktop, one column on phones.
 */
export function ArticleSidebarLayout({ header, main, sidebar, children }: ArticleSidebarLayoutProps) {
    return (
        <Stack width={{ xs: '100%', xl: '90vw' }} mx="auto">
            {header}
            <PageLayoutContainer pb={{ xs: 8, lg: 12 }} width="100%" spacing={6}>
                <Stack direction={{ xs: 'column', lg: 'row' }} spacing={6}>
                    <Stack sx={{ width: { xs: '100%', lg: '65%' }, py: { xs: 5, md: 0 } }}>{main}</Stack>

                    <Box pt={1} sx={{ width: { xs: '100%', lg: '35%' } }}>
                        <Box sx={{ position: { lg: 'sticky' }, top: { lg: '80px' } }}>
                            <Stack
                                bgcolor={sidebarBg}
                                borderRadius={borderRadius.lg}
                                p={{ xs: 1, lg: 5 }}
                                sx={{
                                    maxHeight: { lg: 'calc(100vh - 96px)' },
                                    overflowY: { lg: 'auto' },
                                    scrollbarWidth: 'none',
                                    '&::-webkit-scrollbar': { display: 'none' },
                                }}
                            >
                                {sidebar}
                            </Stack>
                        </Box>
                    </Box>
                </Stack>

                {children}
            </PageLayoutContainer>
        </Stack>
    );
}
