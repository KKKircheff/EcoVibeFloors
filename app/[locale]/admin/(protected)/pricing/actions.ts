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
    effectiveNet,
    rrpWarning,
    pricingSettingsSchema,
    type PricingSettings,
} from '@/lib/pricing/calculate';
import { revalidateProduct } from '../actions';

export interface PricingRow {
    slug: string;
    sku: string;
    priceUnit: 'm2' | 'piece' | 'pack';
    net: number; // effective net (from list price + discount group when available)
    storedNet: number; // what product-costs holds now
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
        const net = effectiveNet(cost, settings);
        const calculatedPrice = p ? calculateShopPrice({ ...cost, net }, settings, p.collection) : null;
        return {
            slug: cost.slug,
            sku: cost.sku,
            priceUnit: cost.priceUnit ?? 'm2',
            net,
            storedNet: cost.net,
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
        const rows = await buildRows(settings);
        const priceChanged = rows.filter((r) => r.calculatedPrice !== null && r.calculatedPrice !== r.currentPrice);
        const netChanged = rows.filter((r) => r.net !== r.storedNet);
        if (priceChanged.length === 0 && netChanged.length === 0) return { success: true, updated: 0 };

        // Firestore batches hold 500 writes at most. Each op is one write.
        type Op = { ref: FirebaseFirestore.DocumentReference; data: Record<string, number> };
        const ops: Op[] = [
            ...priceChanged.map((r) => ({
                ref: adminDb.collection('products').doc(r.slug),
                data: { price: r.calculatedPrice! },
            })),
            ...netChanged.map((r) => ({ ref: adminDb.collection('product-costs').doc(r.slug), data: { net: r.net } })),
        ];
        for (let i = 0; i < ops.length; i += 400) {
            const batch = adminDb.batch();
            for (const op of ops.slice(i, i + 400)) batch.update(op.ref, op.data);
            await batch.commit();
        }
        for (const r of priceChanged) await revalidateProduct(r.collection!, r.pattern!, r.slug);
        return { success: true, updated: priceChanged.length };
    } catch {
        return { success: false, error: 'server_error' };
    }
}
