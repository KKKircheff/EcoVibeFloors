import { Fragment } from 'react';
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

    // Phone: one left-aligned row joined by "·" (fewer rows on a small card). md up: as before.
    return (
        <Stack
            direction="row"
            flexWrap={{ xs: 'wrap', md: 'nowrap' }}
            alignItems={{ xs: 'baseline', md: 'center' }}
            justifyContent={{ xs: 'flex-start', md: 'space-between' }}
            columnGap={{ xs: 0.75, md: 3 }}
        >
            {labels.map((label, i) => (
                <Fragment key={label}>
                    {i > 0 && (
                        <Typography component="span" variant="subtitle1" aria-hidden sx={{ display: { xs: 'inline', md: 'none' } }}>
                            ·
                        </Typography>
                    )}
                    <Typography variant="subtitle1">{label}</Typography>
                </Fragment>
            ))}
        </Stack>
    );
}
