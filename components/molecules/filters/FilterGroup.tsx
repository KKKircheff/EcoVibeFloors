'use client';

import { Checkbox, FormControl, FormControlLabel, FormGroup, FormLabel } from '@mui/material';

export interface FilterGroupOption {
    code: string;
    label: string;
    count: number;
    checked: boolean;
}

export interface FilterGroupProps {
    label: string;
    options: FilterGroupOption[];
    onToggle: (code: string) => void;
}

// A dead-end option (0 results) is disabled, unless it is already ticked: the buyer must be able to untick it.
export function FilterGroup({ label, options, onToggle }: FilterGroupProps) {
    return (
        <FormControl component="fieldset" variant="standard">
            <FormLabel component="legend" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
                {label}
            </FormLabel>
            <FormGroup>
                {options.map((option) => (
                    <FormControlLabel
                        key={option.code}
                        disabled={option.count === 0 && !option.checked}
                        control={
                            <Checkbox
                                size="small"
                                checked={option.checked}
                                onChange={() => onToggle(option.code)}
                            />
                        }
                        label={`${option.label} (${option.count})`}
                    />
                ))}
            </FormGroup>
        </FormControl>
    );
}
