import type { ReactNode } from 'react';
import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import { certScrollMargin } from '@/components/organisms/certificates/CertificatesBlock';

interface BandProps {
    bg: 'white' | 'grey';
    /** Jump target for tiles and buttons. */
    id?: string;
    children: ReactNode;
}

/** Full-width band with alternating contrast. Same width as the home page bands; text blocks cap their own line length. */
export function Band({ bg, id, children }: BandProps) {
    return (
        <PageLayoutContainer
            id={id}
            bgcolor={bg === 'grey' ? 'grey.50' : 'common.white'}
            py={{ xs: 6, md: 10 }}
            sx={{ scrollMarginTop: certScrollMargin }}
        >
            {children}
        </PageLayoutContainer>
    );
}
