'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Button, Drawer, Grid, Stack, Typography } from '@mui/material';

import PrimaryActionButton from '@/components/atoms/buttons/PrimaryActionButton';
import { FilterGroup } from '@/components/molecules/filters/FilterGroup';
import { MobileShowroomCta } from '@/components/molecules/cta/MobileShowroomCta';
import { ProductGrid } from '@/components/organisms/grids/ProductGrid';
import {
    CATEGORY_FILTERS,
    buildFacets,
    describeFilterValue,
    filterLabelPath,
    matchesFilters,
    parseFilterQuery,
    toFilterQuery,
    type FilterCategory,
    type FilterItem,
    type FilterKey,
    type FilterSelection,
} from '@/lib/products/filters';

interface FilterableProductGridProps {
    category: FilterCategory;
    items: FilterItem[];
    showPriceUnit?: boolean;
}

type Translate = (key: string, values?: Record<string, string | number>) => string;

// The page is static. The filter choice lives in the URL query and is read here in the browser,
// so a link keeps the filters and the back button undoes a click. No server request per click.
export function FilterableProductGrid({ category, items, showPriceUnit }: FilterableProductGridProps) {
    const t = useTranslations('filters');
    // Labels come from message paths built at run time, so the typed translator is widened on purpose.
    const translate = useTranslations() as unknown as Translate;
    const locale = useLocale();
    const searchParams = useSearchParams();
    const [drawerOpen, setDrawerOpen] = useState(false);

    const keys = CATEGORY_FILTERS[category];
    const allFacets = useMemo(() => buildFacets(items, keys), [items, keys]);
    const selected = useMemo(() => parseFilterQuery(searchParams, allFacets), [searchParams, allFacets]);
    const facets = useMemo(
        () => buildFacets(items, keys, selected).filter((f) => f.visible),
        [items, keys, selected]
    );

    const filtered = useMemo(
        () => items.filter((i) => matchesFilters(i.values, selected)).map((i) => i.product),
        [items, selected]
    );
    const activeCount = Object.values(selected).reduce((sum, codes) => sum + (codes?.length ?? 0), 0);

    const applySelection = (next: FilterSelection) => {
        const query = toFilterQuery(next);
        window.history.pushState(null, '', query ? `?${query}` : window.location.pathname);
    };

    const toggle = (key: FilterKey, code: string) => {
        const current = selected[key] ?? [];
        const codes = current.includes(code) ? current.filter((c) => c !== code) : [...current, code];
        const next = { ...selected };
        if (codes.length) next[key] = codes;
        else delete next[key];
        applySelection(next);
    };

    const panel = (
        <Stack spacing={3}>
            {facets.map((facet) => (
                <FilterGroup
                    key={facet.key}
                    label={translate(filterLabelPath(facet.key))}
                    options={facet.options.map((o) => {
                        const word = describeFilterValue(category, facet.key, o.code, locale);
                        return {
                            code: o.code,
                            label: translate(word.path, word.values),
                            count: o.count,
                            checked: (selected[facet.key] ?? []).includes(o.code),
                        };
                    })}
                    onToggle={(code) => toggle(facet.key, code)}
                />
            ))}
        </Stack>
    );

    const hasFilters = facets.length > 0;

    return (
        <Stack spacing={3}>
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                spacing={2}
            >
                <Typography variant="subtitle1" role="status">
                    {t('resultCount', { count: filtered.length, total: items.length })}
                </Typography>
                <Stack direction="row" spacing={1}>
                    {activeCount > 0 && (
                        <Button variant="text" onClick={() => applySelection({})}>
                            {t('clear')}
                        </Button>
                    )}
                    {hasFilters && (
                        <Button
                            variant="outlined"
                            onClick={() => setDrawerOpen(true)}
                            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
                        >
                            {t('openFilters')} ({activeCount})
                        </Button>
                    )}
                </Stack>
            </Stack>

            <Grid container spacing={{ xs: 2, md: 4 }}>
                {hasFilters && (
                    <Grid size={{ xs: 12, md: 3 }} sx={{ display: { xs: 'none', md: 'block' } }}>
                        {panel}
                    </Grid>
                )}
                <Grid size={{ xs: 12, md: hasFilters ? 9 : 12 }}>
                    <ProductGrid
                        products={filtered}
                        showPriceUnit={showPriceUnit}
                        emptyMessage={t('empty')}
                        emptyAction={<MobileShowroomCta />}
                    />
                </Grid>
            </Grid>

            <Drawer anchor="bottom" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
                <Stack spacing={3} p={3} sx={{ maxHeight: '85vh', overflowY: 'auto' }}>
                    <Typography variant="h5" component="h2" fontWeight={600}>
                        {t('title')}
                    </Typography>
                    {panel}
                    <Stack direction="row" spacing={1} justifyContent="space-between">
                        {activeCount > 0 ? (
                            <Button variant="text" onClick={() => applySelection({})}>
                                {t('clear')}
                            </Button>
                        ) : (
                            <span />
                        )}
                        <PrimaryActionButton onClick={() => setDrawerOpen(false)}>
                            {t('showResults', { count: filtered.length })}
                        </PrimaryActionButton>
                    </Stack>
                </Stack>
            </Drawer>
        </Stack>
    );
}
