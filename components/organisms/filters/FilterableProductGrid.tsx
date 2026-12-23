'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Box, Button, Drawer, Grid, Stack, Typography } from '@mui/material';

import PrimaryActionButton from '@/components/atoms/buttons/PrimaryActionButton';
import { FilterGroup } from '@/components/molecules/filters/FilterGroup';
import { ActiveFilterChips } from '@/components/molecules/filters/ActiveFilterChips';
import { MobileShowroomCta } from '@/components/molecules/cta/MobileShowroomCta';
import { ProductGrid } from '@/components/organisms/grids/ProductGrid';
import { navbarHeight } from '@/lib/styles/navbarHeight';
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

const PAGE_SIZE = 24;
const MAX_LIMIT = 5000;

// How many cards were shown is kept in the browser's history entry of this list page. Back from a product
// page restores that exact entry, a fresh visit by link has none (so it starts at 24), and a filter click makes a new entry.
// It is only used when the stored filter query equals the current one.
function readLimit(query: string): number {
    // The same component is also rendered on the server (as the Suspense fallback), where there is no history.
    if (typeof window === 'undefined') return PAGE_SIZE;
    const stored = window.history.state?.filterLimit as { query?: string; limit?: number } | undefined;
    const limit = stored?.limit;
    return stored?.query === query && Number.isInteger(limit) && limit! >= PAGE_SIZE && limit! <= MAX_LIMIT
        ? limit!
        : PAGE_SIZE;
}

// Next keeps its own data in history.state, so the old object is copied and only our key is added.
function writeLimit(query: string, limit: number) {
    window.history.replaceState({ ...window.history.state, filterLimit: { query, limit } }, '');
}

interface GridViewProps extends FilterableProductGridProps {
    searchParams: { get(name: string): string | null };
}

// The page is static. The filter choice lives in the URL query and is read in the browser (useSearchParams),
// so a link keeps the filters and the back button undoes a click. No server request per click.
export function FilterableProductGrid(props: FilterableProductGridProps) {
    return <GridView {...props} searchParams={useSearchParams()} />;
}

const NO_FILTERS = new URLSearchParams();

// Suspense fallback of the page above. useSearchParams cannot run on the server of a static page, so this is the
// same view with no filter chosen: count line, filter column and the first 24 cards. The server HTML therefore
// has the layout of the loaded list, and nothing jumps when the browser takes over.
export function FilterableProductGridFallback(props: FilterableProductGridProps) {
    return <GridView {...props} searchParams={NO_FILTERS} />;
}

function GridView({ category, items, showPriceUnit, searchParams }: GridViewProps) {
    const t = useTranslations('filters');
    // Labels come from message paths built at run time, so the typed translator is widened on purpose.
    const translate = useTranslations() as unknown as Translate;
    const locale = useLocale();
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

    // The shown count belongs to one filter query. A different query (e.g. the browser's back button)
    // never inherits it. Filter clicks reset it explicitly in applySelection, so an old "48" cannot return.
    const query = toFilterQuery(selected);
    const [view, setView] = useState(() => ({ query, limit: readLimit(query) }));
    const limit = view.query === query ? view.limit : PAGE_SIZE;

    // A filter click can make the list much shorter. Someone far down the list would then land in the texts below it,
    // so after the new list is on screen the page goes back to the start of the list.
    const listRef = useRef<HTMLDivElement>(null);
    const filterClicked = useRef(false);
    const backToListStart = () => {
        if (!filterClicked.current) return;
        filterClicked.current = false;
        const list = listRef.current;
        if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    // Closing the phone drawer gives focus back to the filter button, which pulls the page down to it again.
    // So with an open drawer the jump waits until it is fully closed (onExited).
    useEffect(() => {
        if (!drawerOpen) backToListStart();
        // eslint-disable-next-line react-hooks/exhaustive-deps -- only a new filter query may start the jump
    }, [query]);

    const applySelection = (next: FilterSelection) => {
        const nextQuery = toFilterQuery(next);
        // Reset the count for every filter change (tick, chip x, clear all): the old entry now says 24 too,
        // and the new history entry has no stored count at all, so an old "48" can never come back.
        filterClicked.current = true;
        setView({ query: nextQuery, limit: PAGE_SIZE });
        writeLimit(query, PAGE_SIZE);
        window.history.pushState(null, '', nextQuery ? `?${nextQuery}` : window.location.pathname);
    };

    const showMore = () => {
        const next = Math.min(limit + PAGE_SIZE, MAX_LIMIT);
        setView({ query, limit: next });
        writeLimit(query, next);
    };

    const toggle = (key: FilterKey, code: string) => {
        const current = selected[key] ?? [];
        const codes = current.includes(code) ? current.filter((c) => c !== code) : [...current, code];
        const next = { ...selected };
        if (codes.length) next[key] = codes;
        else delete next[key];
        applySelection(next);
    };

    const valueLabel = (key: FilterKey, code: string) => {
        const word = describeFilterValue(category, key, code, locale);
        return translate(word.path, word.values);
    };

    const chips = keys.flatMap((key) =>
        (selected[key] ?? []).map((code) => {
            const name = `${translate(filterLabelPath(key))}: ${valueLabel(key, code)}`;
            return { id: `${key}|${code}`, label: name, removeLabel: t('removeFilter', { name }) };
        })
    );

    const removeChip = (id: string) => {
        const [key, code] = id.split('|') as [FilterKey, string];
        toggle(key, code);
    };

    const panel = (
        <Stack spacing={3}>
            {facets.map((facet) => (
                <FilterGroup
                    key={facet.key}
                    label={translate(filterLabelPath(facet.key))}
                    options={facet.options.map((o) => ({
                        code: o.code,
                        label: valueLabel(facet.key, o.code),
                        count: o.count,
                        checked: (selected[facet.key] ?? []).includes(o.code),
                    }))}
                    onToggle={(code) => toggle(facet.key, code)}
                />
            ))}
        </Stack>
    );

    const hasFilters = facets.length > 0;

    return (
        <Stack
            ref={listRef}
            spacing={3}
            sx={{ scrollMarginTop: { xs: `calc(${navbarHeight.xs} + 16px)`, md: `calc(${navbarHeight.md} + 16px)` } }}
        >
            <Typography variant="subtitle1" role="status">
                {t('resultCount', { count: filtered.length, total: items.length })}
            </Typography>

            <ActiveFilterChips
                chips={chips}
                clearLabel={t('clear')}
                onRemove={removeChip}
                onClear={() => applySelection({})}
            />

            <Grid container spacing={{ xs: 2, md: 4 }}>
                {hasFilters && (
                    <Grid size={{ xs: 12, md: 'auto' }} sx={{ display: { xs: 'none', md: 'block' }, width: { md: 232 } }}>
                        {/* Fixed width: a share of the row is too wide on large screens and breaks the labels on small ones. */}
                        {/* Sticky needs no scrolling parent: html/body use overflow-x: clip, which keeps it working. */}
                        <Box
                            sx={{
                                position: 'sticky',
                                top: `calc(${navbarHeight.md} + 16px)`,
                                maxHeight: `calc(100vh - ${navbarHeight.md} - 32px)`,
                                overflowY: 'auto',
                                pr: 1,
                                // No visible scrollbar (founder). The fade at the bottom shows that more filters follow;
                                // the bottom padding keeps the last filter clear of the fade.
                                scrollbarWidth: 'none',
                                '&::-webkit-scrollbar': { display: 'none' },
                                pb: 5,
                                maskImage: 'linear-gradient(to bottom, #000 calc(100% - 40px), transparent)',
                            }}
                        >
                            {panel}
                        </Box>
                    </Grid>
                )}
                <Grid size={{ xs: 12, md: hasFilters ? 'grow' : 12 }} sx={{ minWidth: 0 }}>
                    <Stack spacing={4}>
                        <ProductGrid
                            products={filtered.slice(0, limit)}
                            showPriceUnit={showPriceUnit}
                            emptyMessage={t('empty')}
                            emptyAction={<MobileShowroomCta />}
                        />
                        {filtered.length > limit && (
                            <Stack alignItems="center">
                                <PrimaryActionButton variant="outlined" onClick={showMore}>
                                    {t('showMore')}
                                </PrimaryActionButton>
                            </Stack>
                        )}
                        {hasFilters && (
                            // Sticky at the bottom of the viewport while the list is on screen. It keeps clear of the
                            // chat and back-to-top buttons (fixed, right 24 px, 56 px wide) by leaving 96 px on the right.
                            <Box
                                sx={{
                                    display: { xs: 'block', md: 'none' },
                                    position: 'sticky',
                                    bottom: 24,
                                    zIndex: 999,
                                    alignSelf: 'flex-start',
                                    maxWidth: 'calc(100% - 96px)',
                                }}
                            >
                                <PrimaryActionButton
                                    onClick={() => setDrawerOpen(true)}
                                    sx={{ py: 1.25, px: 3, boxShadow: 3 }}
                                >
                                    {t('openFilters')}
                                    {activeCount > 0 && ` (${activeCount})`}
                                </PrimaryActionButton>
                            </Box>
                        )}
                    </Stack>
                </Grid>
            </Grid>

            <Drawer
                anchor="bottom"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                slotProps={{ transition: { onExited: () => requestAnimationFrame(backToListStart) } }}
            >
                <Stack spacing={3} px={3} pt={3} sx={{ maxHeight: '85vh', overflowY: 'auto' }}>
                    <Typography variant="h5" component="h2" fontWeight={600}>
                        {t('title')}
                    </Typography>
                    {panel}
                    {/* Stays visible: the filter list is longer than the phone screen. One button per row, so BG labels fit on one line. */}
                    <Stack spacing={1} py={2} bgcolor="background.paper" sx={{ position: 'sticky', bottom: 0, zIndex: 1 }}>
                        <PrimaryActionButton fullWidth onClick={() => setDrawerOpen(false)}>
                            {t('showResults', { count: filtered.length })}
                        </PrimaryActionButton>
                        {activeCount > 0 && (
                            <Button variant="text" fullWidth onClick={() => applySelection({})}>
                                {t('clear')}
                            </Button>
                        )}
                    </Stack>
                </Stack>
            </Drawer>
        </Stack>
    );
}
