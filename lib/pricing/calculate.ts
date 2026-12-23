/**
 * Pure pricing maths. No Firebase here on purpose: client components may import
 * the types and defaults, while the secret data (net prices, settings) is only
 * ever read in `admin-pricing.ts` (server-only).
 */
import { z } from 'zod';
import { getPriceUnit, isValidCollection, type PriceUnit } from '@/types/products';

export type DiscountGroup = 'standard' | 'accessories' | 'divisio';

// Ter Hürne shows RRP = list price + 4.9%. This is the supplier's rule, not our editable surcharge.
export const TER_HURNE_RRP_FACTOR = 1.049;

export interface PricingSettings {
    surchargePct: number;
    vatPct: number;
    defaultMargin: number;
    categoryMargins: Record<string, number>;
    transport: Record<PriceUnit, number>;
    // Percent off the supplier list price, per product group.
    discountGroups: Record<DiscountGroup, number>;
}

export interface ProductCost {
    slug: string;
    sku: string;
    net: number;
    // Set by the import. When both exist, "net" can be recomputed from the discount group.
    listPrice?: number;
    discountGroup?: DiscountGroup;
    rrp?: number;
    priceUnit?: PriceUnit;
    currency?: string;
    source?: string;
}

// Used when settings/pricing does not exist yet. The doc is created only on Save.
export const DEFAULT_PRICING_SETTINGS: PricingSettings = {
    surchargePct: 4.9,
    vatPct: 20,
    defaultMargin: 1.5,
    categoryMargins: {},
    transport: { m2: 5, piece: 0, pack: 0 },
    discountGroups: { standard: 35, accessories: 42, divisio: 23 },
};

/** Merge a stored settings doc over the defaults so a partly filled doc never breaks the maths. */
export function mergePricingSettings(raw: Record<string, any> | undefined): PricingSettings {
    const d = raw ?? {};
    return {
        ...DEFAULT_PRICING_SETTINGS,
        ...d,
        categoryMargins: d.categoryMargins ?? {},
        transport: { ...DEFAULT_PRICING_SETTINGS.transport, ...d.transport },
        discountGroups: { ...DEFAULT_PRICING_SETTINGS.discountGroups, ...d.discountGroups },
    } as PricingSettings;
}

const money = (max: number) => z.number().finite().min(0).max(max);

// Server re-validates with this schema: never trust the form.
export const pricingSettingsSchema = z.object({
    surchargePct: money(100),
    vatPct: money(100),
    defaultMargin: z.number().finite().min(1).max(10),
    categoryMargins: z
        .record(z.string(), z.number().finite().min(1).max(10))
        .refine((m) => Object.keys(m).every(isValidCollection), 'Unknown collection'),
    transport: z.object({ m2: money(10000), piece: money(10000), pack: money(10000) }),
    discountGroups: z.object({ standard: money(90), accessories: money(90), divisio: money(90) }),
});

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Buying price = list price minus the discount of the product's group. */
export function netFromListPrice(listPrice: number, group: DiscountGroup, settings: PricingSettings): number {
    return round2(listPrice * (1 - settings.discountGroups[group] / 100));
}

export function rrpFromListPrice(listPrice: number): number {
    return round2(listPrice * TER_HURNE_RRP_FACTOR);
}

/** Net from list price + group when the cost doc has them, else the stored net (older products). */
export function effectiveNet(cost: ProductCost, settings: PricingSettings): number {
    if (cost.listPrice !== undefined && cost.discountGroup && cost.discountGroup in settings.discountGroups) {
        return netFromListPrice(cost.listPrice, cost.discountGroup, settings);
    }
    return cost.net;
}

export function marginFor(settings: PricingSettings, collection: string): number {
    return settings.categoryMargins[collection] ?? settings.defaultMargin;
}

/**
 * Shop price incl. VAT, rounded to 2 decimals (no "nice" rounding yet).
 * Transport comes after the margin: the customer pays the real transport cost, we take no profit on it.
 * VAT is on everything: goods, our margin and transport.
 */
export function calculateShopPrice(
    cost: Pick<ProductCost, 'net' | 'priceUnit'>,
    settings: PricingSettings,
    collection: string
): number {
    const transport = settings.transport[getPriceUnit(cost)] ?? 0;
    const raw =
        (cost.net * (1 + settings.surchargePct / 100) * marginFor(settings, collection) + transport) *
        (1 + settings.vatPct / 100);
    return Math.round(raw * 100) / 100;
}

/** True when the shop price is more than 10% above RRP incl. VAT. */
export function rrpWarning(shopPriceInclVat: number, rrp: number | undefined, vatPct: number): boolean {
    if (!rrp || rrp <= 0) return false;
    return shopPriceInclVat > rrp * (1 + vatPct / 100) * 1.1;
}
