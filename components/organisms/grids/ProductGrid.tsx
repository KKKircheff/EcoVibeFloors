import React from 'react';
import { Grid, Typography, Stack } from '@mui/material';
import { CardProduct } from '@/types/products';
import { ProductCard } from '@/components/organisms/cards/ProductCard';

export interface ProductGridProps {
    products: CardProduct[];
    emptyMessage?: string;
    // Shown under the empty message, e.g. the mobile-showroom call to action.
    emptyAction?: React.ReactNode;
    showPriceUnit?: boolean;
}

export function ProductGrid({ products, emptyMessage, emptyAction, showPriceUnit }: ProductGridProps) {

    if (products.length === 0) {
        return (
            <Stack alignItems="center" justifyContent="center" spacing={4} py={8}>
                <Typography variant="h5" color="text.secondary">
                    {emptyMessage}
                </Typography>
                {emptyAction}
            </Stack>
        );
    }

    return (
        <Grid container spacing={{ xs: 2, md: 3, xl: 4 }}>
            {products.map((product) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, xl: 3 }} key={product.sku}>
                    <ProductCard product={product} showPriceUnit={showPriceUnit} />
                </Grid>
            ))}
        </Grid>
    );
}
