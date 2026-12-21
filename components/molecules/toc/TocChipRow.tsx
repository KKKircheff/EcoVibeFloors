import { Chip, Stack } from '@mui/material';
import type { TocItem } from './TocCard';

/** Phone version of the TOC card: a wrapping row of jump chips. */
export function TocChipRow({ items, label }: { items: TocItem[]; label: string }) {
    if (items.length === 0) return null;
    return (
        <Stack component="nav" aria-label={label} direction="row" flexWrap="wrap" gap={1}>
            {items.map((item) => (
                <Chip
                    key={item.anchor}
                    component="a"
                    href={`#${item.anchor}`}
                    label={item.text}
                    size="small"
                    variant="outlined"
                    color="primary"
                    clickable
                />
            ))}
        </Stack>
    );
}
