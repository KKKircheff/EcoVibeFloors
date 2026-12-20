'use server';

/**
 * Admin Server Actions — revalidate static product pages after saves.
 *
 * Called from ProductForm after a successful create/update so the public
 * pages reflect the new data without a full redeploy.
 */

import { revalidatePath } from 'next/cache';
import { routing } from '@/i18n/routing';
import { toRouteCollection } from '@/lib/products/catalogue';

/**
 * Purge cached pages for a specific product across all locales.
 * Next.js will regenerate the page on the next visitor's request.
 */
export async function revalidateProduct(
    collection: string,
    pattern: string,
    slug: string
): Promise<void> {
    // Old 'oak' docs (DIG) are served under /parquet.
    collection = toRouteCollection(collection);
    for (const locale of routing.locales) {
        // Category page (Ter Hürne range) shows one card per pattern, so it changes too.
        revalidatePath(`/${locale}/${collection}`);
        revalidatePath(`/${locale}/${collection}/${pattern}/${slug}`);
        // Also revalidate the pattern listing page (shows updated product card)
        revalidatePath(`/${locale}/${collection}/${pattern}`);
    }
}

/**
 * Purge cached pages for a treatment (now under /parquet) across all locales.
 */
export async function revalidateTreatment(slug: string): Promise<void> {
    for (const locale of routing.locales) {
        revalidatePath(`/${locale}/parquet/treatments/${slug}`);
    }
}

/**
 * Purge cached pages for a blog post across all locales.
 */
export async function revalidateBlogPost(slug: string): Promise<void> {
    for (const locale of routing.locales) {
        revalidatePath(`/${locale}/blog/${slug}`);
        revalidatePath(`/${locale}/blog`);
    }
}
