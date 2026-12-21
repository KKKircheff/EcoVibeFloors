import { Stack, Typography } from '@mui/material';

/** The small row under a product name (card and product page): up to two labels, spread left/right on desktop. */
export function ProductInfoRow({ labels }: { labels: string[] }) {
    if (labels.length === 0) return null;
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
