import { Suspense } from 'react';
import { Stack, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import { ProductGrid } from '@/components/organisms/grids/ProductGrid';
import { FilterableProductGrid } from '@/components/organisms/filters/FilterableProductGrid';
import { buildFilterItems, type FilterCategory } from '@/lib/products/filters';
import type { Product } from '@/types/products';

interface CategoryProductsProps {
    category: FilterCategory;
    products: Product[];
    showPriceUnit?: boolean;
    // Pattern pages already have an h1 that names the list, so they hide this title.
    showTitle?: boolean;
}

// Server part: the full product list is mapped to small card items here, so the browser only gets what it shows.
export async function CategoryProducts({ category, products, showPriceUnit, showTitle = true }: CategoryProductsProps) {
    const t = await getTranslations('filters');
    const items = buildFilterItems(products, category);

    return (
        <Stack spacing={4}>
            {showTitle && (
                <Typography variant="h3" component="h2" fontWeight={600} textAlign="center">
                    {t('allProducts')}
                </Typography>
            )}
            {/* useSearchParams needs a Suspense boundary on a static page. The fallback is the full list,
                so crawlers and slow phones still get every product in the HTML. */}
            <Suspense
                fallback={<ProductGrid products={items.map((i) => i.product)} showPriceUnit={showPriceUnit} />}
            >
                <FilterableProductGrid category={category} items={items} showPriceUnit={showPriceUnit} />
            </Suspense>
        </Stack>
    );
}
