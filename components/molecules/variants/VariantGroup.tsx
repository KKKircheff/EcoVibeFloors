import type { ComponentProps, KeyboardEventHandler } from 'react';
import { Box } from '@mui/material';
import VariantButton from '@/components/atoms/buttons/VariantButton';

interface VariantGroupProps {
    /** Name of the group for screen readers. The visible title sits above, in the picker. */
    label: string;
    options: { label: string; detail?: string; href?: string; current: boolean; tab?: ComponentProps<typeof VariantButton>['tab'] }[];
    role?: 'group' | 'tablist';
    onKeyDown?: KeyboardEventHandler<HTMLDivElement>;
    /** 'choice': a fixed set of short names, all visible at once (2 per row on phones, natural widths from md). */
    layout?: 'equal' | 'choice';
}

const layoutSx = {
    equal: {
        display: 'grid',
        gap: 1,
        gridTemplateColumns: { xs: 'repeat(auto-fit, minmax(130px, 1fr))', sm: 'repeat(auto-fit, minmax(150px, 1fr))' },
    },
    choice: {
        display: { xs: 'grid', md: 'flex' },
        flexWrap: 'wrap',
        gap: 1,
        gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(4, minmax(0, 1fr))' },
    },
} as const;

/** A row of variant buttons. The row wraps on a phone. No hooks, so it works as a server or a client part. */
export default function VariantGroup({ label, options, role = 'group', onKeyDown, layout = 'equal' }: VariantGroupProps) {
    return (
        <Box role={role} aria-label={label} onKeyDown={onKeyDown} sx={layoutSx[layout]}>
            {options.map((option) => (
                <VariantButton
                    key={`${option.label}|${option.detail ?? ''}|${option.href ?? 'current'}`}
                    label={option.label}
                    detail={option.detail}
                    href={option.href}
                    tab={option.tab}
                />
            ))}
        </Box>
    );
}
