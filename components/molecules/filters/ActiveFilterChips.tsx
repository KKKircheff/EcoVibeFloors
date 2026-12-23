'use client';

import { Button, Chip, Stack } from '@mui/material';

export interface ActiveFilterChip {
    id: string;
    label: string;
    removeLabel: string;
}

interface ActiveFilterChipsProps {
    chips: ActiveFilterChip[];
    clearLabel: string;
    onRemove: (id: string) => void;
    onClear: () => void;
}

// Same chip look as the product-page info chips. Renders nothing while no filter is active.
export function ActiveFilterChips({ chips, clearLabel, onRemove, onClear }: ActiveFilterChipsProps) {
    if (chips.length === 0) return null;

    return (
        <Stack direction="row" flexWrap="wrap" alignItems="center" gap={1}>
            {chips.map((chip) => (
                <Chip
                    key={chip.id}
                    label={chip.label}
                    color="primary"
                    size="small"
                    onDelete={() => onRemove(chip.id)}
                    deleteIcon={<span aria-label={chip.removeLabel} role="img">✕</span>}
                />
            ))}
            <Button variant="text" size="small" onClick={onClear}>
                {clearLabel}
            </Button>
        </Stack>
    );
}
