'use client';
import { useId, useState, type ReactNode } from 'react';
import { Box, Button, Stack } from '@mui/material';

import { borderRadius } from '@/lib/styles/borderRadius';

interface PhoneReadMoreProps {
    /** The long text. It is rendered on the server and stays in the HTML; phones only hide it with CSS. */
    children: ReactNode;
    moreLabel: string;
    lessLabel: string;
}

/** Long text with a "Read more" toggle on phones. From md up the text is always shown and there is no button. */
export function PhoneReadMore({ children, moreLabel, lessLabel }: PhoneReadMoreProps) {
    const [open, setOpen] = useState(false);
    const contentId = useId();

    return (
        <Stack alignItems="center" sx={{ width: '100%' }}>
            <Box id={contentId} sx={{ display: { xs: open ? 'block' : 'none', md: 'block' }, width: '100%' }}>
                {children}
            </Box>
            <Button
                variant="text"
                color="primary"
                aria-expanded={open}
                aria-controls={contentId}
                onClick={() => setOpen((v) => !v)}
                sx={{ display: { xs: 'inline-flex', md: 'none' }, mt: 2, borderRadius: borderRadius.no }}
            >
                {open ? lessLabel : moreLabel}
            </Button>
        </Stack>
    );
}
