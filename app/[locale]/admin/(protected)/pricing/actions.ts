'use server';

/**
 * Pricing server actions. Every action: admin + origin check first, then
 * server-side validation. Only the calculated `price` is ever written to `products`.
 */
import { adminDb } from '@/lib/firebase-admin';
import { verifyAdminRequest } from '@/lib/security/verify-admin-request';
import { getPricingSettings, savePricingSettings, getProductCosts } from '@/lib/pricing/admin-pricing';
import {
    calculateShopPrice,
    rrpWarning,
    pricingSettingsSchema,
    type PricingSettings,
} from '@/lib/pricing/calculate';
import { revalidateProduct } from '../actions';

export interface PricingRow {
    slug: string;
    sku: string;
    priceUnit: 'm2' | 'piece' | 'pack';
    net: number;
    rrp: number | null;
    productName: string | null; // null = cost doc has no matching product
    collection: string | null;
    pattern: string | null;
    currentPrice: number | null;
    calculatedPrice: number | null;
    warning: boolean;
}

type Fail = { success: false; error: 'forbidden' | 'unauthorized' | 'invalid' | 'server_error' };

async function buildRows(settings: PricingSettings): Promise<PricingRow[]> {
    const costs = await getProductCosts();
    if (costs.length === 0) return [];
    const snaps = await adminDb.getAll(...costs.map((c) => adminDb.collection('products').doc(c.slug)));
    return costs.map((cost, i) => {
        const p = snaps[i].exists ? snaps[i].data()! : null;
        const calculatedPrice = p ? calculateShopPrice(cost, settings, p.collection) : null;
        return {
            slug: cost.slug,
            sku: cost.sku,
            priceUnit: cost.priceUnit ?? 'm2',
            net: cost.net,
            rrp: cost.rrp ?? null,
            productName: p ? (p.i18n?.bg?.name ?? p.i18n?.en?.name ?? cost.slug) : null,
            collection: p?.collection ?? null,
            pattern: p?.pattern ?? null,
            currentPrice: p?.price ?? null,
            calculatedPrice,
            warning: calculatedPrice !== null && rrpWarning(calculatedPrice, cost.rrp, settings.vatPct),
        };
    });
}

export async function loadPricingData(
    idToken: string
): Promise<{ success: true; settings: PricingSettings; rows: PricingRow[] } | Fail> {
    const check = await verifyAdminRequest(idToken);
    if (!check.ok) return { success: false, error: check.error };
    try {
        const settings = await getPricingSettings();
        return { success: true, settings, rows: await buildRows(settings) };
    } catch {
        return { success: false, error: 'server_error' };
    }
}

export async function savePricingSettingsAction(
    idToken: string,
    input: unknown
): Promise<{ success: true } | Fail> {
    const check = await verifyAdminRequest(idToken);
    if (!check.ok) return { success: false, error: check.error };
    const parsed = pricingSettingsSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: 'invalid' };
    try {
        await savePricingSettings(parsed.data);
        return { success: true };
    } catch {
        return { success: false, error: 'server_error' };
    }
}

export async function recalculatePricesAction(
    idToken: string
): Promise<{ success: true; updated: number } | Fail> {
    const check = await verifyAdminRequest(idToken);
    if (!check.ok) return { success: false, error: check.error };
    try {
        const settings = await getPricingSettings();
        const changed = (await buildRows(settings)).filter(
            (r) => r.calculatedPrice !== null && r.calculatedPrice !== r.currentPrice
        );
        if (changed.length === 0) return { success: true, updated: 0 };

        // Firestore batches hold 500 writes at most.
        for (let i = 0; i < changed.length; i += 400) {
            const batch = adminDb.batch();
            for (const r of changed.slice(i, i + 400)) {
                batch.update(adminDb.collection('products').doc(r.slug), { price: r.calculatedPrice });
            }
            await batch.commit();
        }
        for (const r of changed) await revalidateProduct(r.collection!, r.pattern!, r.slug);
        return { success: true, updated: changed.length };
    } catch {
        return { success: false, error: 'server_error' };
    }
}
