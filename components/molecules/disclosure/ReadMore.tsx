'use client';

import { useId, useState, type ReactNode } from 'react';
import { Button, Collapse, Stack } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface ReadMoreProps {
    moreLabel: string;
    lessLabel: string;
    /** Server-rendered text: it stays in the HTML (search engines read it) and only its height is animated. */
    children: ReactNode;
}

/** In-place "read more". Kept tiny on purpose: the only browser-side part of the certificate cards. */
export function ReadMore({ moreLabel, lessLabel, children }: ReadMoreProps) {
    const [open, setOpen] = useState(false);
    const panelId = useId();

    return (
        <Stack alignItems="center" width="100%">
            <Button
                variant="text"
                size="small"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((v) => !v)}
                endIcon={
                    <ExpandMoreIcon
                        sx={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                    />
                }
                sx={{ fontWeight: 600 }}
            >
                {open ? lessLabel : moreLabel}
            </Button>
            <Collapse in={open} id={panelId} sx={{ width: '100%' }}>
                <Stack spacing={1.5} pt={1} textAlign="left">
                    {children}
                </Stack>
            </Collapse>
        </Stack>
    );
}
