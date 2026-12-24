'use client';

import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { Box } from '@mui/material';

import VariantGroup from '@/components/molecules/variants/VariantGroup';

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

    // Tab list keyboard rule: only the current tab is in the page tab order, arrows move between tabs.
    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const last = ids.length - 1;
        const next = {
            ArrowRight: value === last ? 0 : value + 1,
            ArrowLeft: value === 0 ? last : value - 1,
            Home: 0,
            End: last,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        setValue(next);
        document.getElementById(`structure-tab-${ids[next]}`)?.focus();
    };

    return (
        <Box>
            <Box mb={{ xs: 3, md: 5 }}>
                <VariantGroup
                    role="tablist"
                    layout="choice"
                    label={ariaLabel}
                    onKeyDown={onKeyDown}
                    options={labels.map((label, i) => ({
                        label,
                        current: i === value,
                        // The key inside VariantGroup is built from these, so each label must be unique.
                        tab: {
                            id: `structure-tab-${ids[i]}`,
                            controls: `structure-panel-${ids[i]}`,
                            selected: i === value,
                            onSelect: () => setValue(i),
                        },
                    }))}
                />
            </Box>

            {panels.map((panel, i) => (
                <Box
                    key={ids[i]}
                    role="tabpanel"
                    tabIndex={0}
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
