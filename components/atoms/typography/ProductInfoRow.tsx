import { Chip, Stack, Typography } from '@mui/material';

interface ProductInfoRowProps {
    labels: string[];
    /** 'text' = plain row (product cards). 'chips' = product page, same look as the DIG finish chip. */
    variant?: 'text' | 'chips';
}

/** The small row under a product name: up to two labels. */
export function ProductInfoRow({ labels, variant = 'text' }: ProductInfoRowProps) {
    if (labels.length === 0) return null;

    if (variant === 'chips') {
        // flex 1 1 0: two chips share the row in halves, one chip fills it. A long label wraps to its own row.
        return (
            <Stack direction="row" flexWrap="wrap" gap={1} width="100%">
                {labels.map((label) => (
                    <Chip
                        key={label}
                        label={label}
                        size="small"
                        color="primary"
                        sx={{ flex: '1 1 0', minWidth: 'max-content' }}
                    />
                ))}
            </Stack>
        );
    }

    return (
        <Stack direction={{ xs: 'column', md: 'row' }} alignItems="center" justifyContent="space-between" columnGap={3}>
            {labels.map((label) => (
                <Typography key={label} variant="subtitle1">
                    {label}
                </Typography>
            ))}
        </Stack>
    );
}
