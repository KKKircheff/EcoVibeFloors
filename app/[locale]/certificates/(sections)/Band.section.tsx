import type { ReactNode } from 'react';
import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import { Box } from '@mui/material';
import { certScrollMargin } from '@/components/organisms/certificates/CertificatesBlock';

interface BandProps {
    bg: 'white' | 'grey';
    /** Jump target for tiles and buttons. */
    id?: string;
    children: ReactNode;
}

/** Full-width band with alternating contrast. Content stops at 1200 px so it stays readable on a 2560 px screen. */
export function Band({ bg, id, children }: BandProps) {
    return (
        <PageLayoutContainer
            id={id}
            bgcolor={bg === 'grey' ? 'grey.50' : 'common.white'}
            py={{ xs: 6, md: 10 }}
            sx={{ scrollMarginTop: certScrollMargin }}
        >
            <Box width="100%" maxWidth={1200} mx="auto">
                {children}
            </Box>
        </PageLayoutContainer>
    );
}
