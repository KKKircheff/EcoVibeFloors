import 'server-only';
import { Stack, Typography, Grid, Card, Divider } from '@mui/material';
import { getTranslations } from 'next-intl/server';

export interface SpecItem {
    label: string;
    value: string;
}

export interface SpecCategory {
    titleKey?: string;
    /** Already translated group title. Wins over titleKey. */
    title?: string;
    specs: SpecItem[] | string[]; // Can be pre-translated or translation keys
}

export interface ProductSpecsProps {
    translationKey?: string;
    specCategories: SpecCategory[];
    title?: string;
}

export async function ProductSpecs({
    translationKey,
    specCategories,
    title
}: ProductSpecsProps) {
    // Only key-based specs need a namespace; pre-translated groups (category info) pass none.
    const t = await getTranslations(translationKey);

    // Resolve keys first, then drop empty rows and whole groups left with no rows.
    const groups = specCategories
        .map((category) => ({
            title: category.title ?? (category.titleKey ? t(category.titleKey) : ''),
            rows: category.specs
                .map((spec) =>
                    typeof spec === 'string'
                        ? { label: t(`specifications.${spec}.label`), value: t(`specifications.${spec}.value`) }
                        : spec
                )
                .filter((row) => !isNotAvailable(row.value)),
        }))
        .filter((group) => group.rows.length > 0);

    return (
        <Grid container spacing={4}>
            {groups.map((group, groupIndex) => (
                <Grid key={groupIndex} size={{ xs: 12, md: 6 }}>
                    <Stack p={3} px={{ xs: 0, md: 3 }}>
                        <Typography variant="h6" color="info.500" fontWeight={500} pb={3}>
                            {group.title}
                        </Typography>
                        <Stack spacing={2}>
                            {group.rows.map((row, rowIndex) => (
                                <Stack key={rowIndex} spacing={2}>
                                    {/* Phone: gap between label and value and an even split, so a long value wraps instead of touching the label. */}
                                    <Stack direction="row" justifyContent="space-between" columnGap={{ xs: 2, md: 0 }}>
                                        <Typography
                                            variant="body1"
                                            fontWeight={400}
                                            sx={{ flex: { xs: '1 1 0', md: '0 1 auto' }, minWidth: 0, overflowWrap: { xs: 'anywhere', md: 'normal' } }}
                                        >
                                            {row.label}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            fontWeight={400}
                                            sx={{
                                                flex: { xs: '1 1 0', md: '0 1 auto' },
                                                minWidth: 0,
                                                textAlign: { xs: 'right', md: 'left' },
                                                overflowWrap: { xs: 'anywhere', md: 'normal' },
                                            }}
                                        >
                                            {row.value}
                                        </Typography>
                                    </Stack>
                                    {rowIndex < group.rows.length - 1 && <Divider />}
                                </Stack>
                            ))}
                        </Stack>
                    </Stack>
                </Grid>
            ))}
        </Grid>
    );
}

// Some supplier values are the placeholder "N/A" / "N/A m²". A row with no real value says nothing, so it is not shown.
function isNotAvailable(value: string): boolean {
    return /^n\/a(\s*m²)?$/i.test(value.trim());
}