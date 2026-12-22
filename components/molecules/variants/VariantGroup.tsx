import { Box } from '@mui/material';
import VariantButton from '@/components/atoms/buttons/VariantButton';

interface VariantGroupProps {
    /** Name of the group for screen readers. The visible title sits above, in the picker. */
    label: string;
    options: { label: string; detail?: string; href?: string; current: boolean }[];
}

/** A row of variant buttons. Equal widths; the row wraps on a phone. */
export default function VariantGroup({ label, options }: VariantGroupProps) {
    return (
        <Box
            role="group"
            aria-label={label}
            sx={{
                display: 'grid',
                gap: 1,
                gridTemplateColumns: { xs: 'repeat(auto-fit, minmax(130px, 1fr))', sm: 'repeat(auto-fit, minmax(150px, 1fr))' },
            }}
        >
            {options.map((option) => (
                <VariantButton
                    key={`${option.label}|${option.detail ?? ''}|${option.href ?? 'current'}`}
                    label={option.label}
                    detail={option.detail}
                    href={option.href}
                />
            ))}
        </Box>
    );
}
