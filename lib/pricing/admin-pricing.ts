/**
 * Server-only access to the secret pricing data (settings/pricing, product-costs).
 * Only code under the protected admin area may import this file.
 */
import 'server-only';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebase-admin';
import {
    DEFAULT_PRICING_SETTINGS,
    type PricingSettings,
    type ProductCost,
} from '@/lib/pricing/calculate';

const SETTINGS_DOC = 'settings/pricing';
const COSTS_COLLECTION = 'product-costs';

export async function getPricingSettings(): Promise<PricingSettings> {
    const snap = await adminDb.doc(SETTINGS_DOC).get();
    if (!snap.exists) return DEFAULT_PRICING_SETTINGS;
    const d = snap.data()!;
    // Merge over defaults so a partly filled doc never breaks the maths.
    return {
        ...DEFAULT_PRICING_SETTINGS,
        ...d,
        categoryMargins: d.categoryMargins ?? {},
        transport: { ...DEFAULT_PRICING_SETTINGS.transport, ...d.transport },
        discountGroups: { ...DEFAULT_PRICING_SETTINGS.discountGroups, ...d.discountGroups },
    } as PricingSettings;
}

export async function savePricingSettings(settings: PricingSettings): Promise<void> {
    await adminDb.doc(SETTINGS_DOC).set({ ...settings, updatedAt: FieldValue.serverTimestamp() });
}

export async function getProductCosts(): Promise<ProductCost[]> {
    const snap = await adminDb.collection(COSTS_COLLECTION).get();
    return snap.docs.map((d) => {
        // Timestamps are not plain objects; drop them before data leaves the server.
        const data = Object.fromEntries(
            Object.entries(d.data()).filter(([, v]) => !(v instanceof Timestamp))
        );
        return { ...data, slug: d.id } as ProductCost;
    });
}
