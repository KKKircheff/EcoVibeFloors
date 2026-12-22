import 'server-only';
import { Stack, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import VariantGroup from '@/components/molecules/variants/VariantGroup';
import { getProductsByDesignFamily } from '@/lib/firebase/admin-products';
import { buildVariantOptions } from '@/lib/products/variantOptions';
import type { Product } from '@/types/products';

interface ProductVariantPickerProps {
    product: Product;
    locale: string;
}

/**
 * "Other versions of this design" under the add-to-request buttons. Shows nothing for a design with one product.
 * All choosing rules live in lib/products/variantOptions.ts; this part only reads the family and draws it.
 */
export default async function ProductVariantPicker({ product, locale }: ProductVariantPickerProps) {
    if (!product.designFamily) return null;

    const tAll = await getTranslations();
    const family = await getProductsByDesignFamily(product.designFamily);
    // A founder preview of a draft is not in the public family: add it, or its own button would be missing.
    const all = family.some((p) => p.slug === product.slug) ? family : [...family, product];
    const options = buildVariantOptions(product, all, locale, (key, values) => tAll(key as 'filters.title', values));
    if (options.length === 0) return null;

    const title = tAll('products.variants.title');

    return (
        <Stack spacing={1}>
            {/* Same look as the size lines (Length / Width) higher on the page. */}
            <Typography variant="body1" color="info.400">
                <strong>{title}</strong>
            </Typography>
            <VariantGroup label={title} options={options} />
        </Stack>
    );
}
