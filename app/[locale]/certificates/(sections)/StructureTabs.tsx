'use client';

import { useState, type ReactNode } from 'react';
import { Box, Tab, Tabs } from '@mui/material';

interface StructureTabsProps {
    ariaLabel: string;
    ids: string[];
    labels: string[];
    /** Server-rendered panels, same order as `labels`. All stay in the HTML (search engines read them); only `hidden` changes. */
    panels: ReactNode[];
}

/** The only browser-side part of the structure section: it shows one panel and hides the rest. */
export function StructureTabs({ ariaLabel, ids, labels, panels }: StructureTabsProps) {
    const [value, setValue] = useState(0);

    return (
        <Box>
            <Tabs
                value={value}
                onChange={(_, next: number) => setValue(next)}
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
                aria-label={ariaLabel}
                sx={{ borderBottom: 1, borderColor: 'divider', mb: { xs: 3, md: 5 } }}
            >
                {labels.map((label, i) => (
                    <Tab
                        key={ids[i]}
                        label={label}
                        id={`structure-tab-${ids[i]}`}
                        aria-controls={`structure-panel-${ids[i]}`}
                        sx={{ textTransform: 'none', fontWeight: 600, fontSize: '1rem' }}
                    />
                ))}
            </Tabs>

            {panels.map((panel, i) => (
                <Box
                    key={ids[i]}
                    role="tabpanel"
                    hidden={i !== value}
                    id={`structure-panel-${ids[i]}`}
                    aria-labelledby={`structure-tab-${ids[i]}`}
                >
                    {panel}
                </Box>
            ))}
        </Box>
    );
}
