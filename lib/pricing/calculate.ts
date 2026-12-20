/**
 * Pure pricing maths. No Firebase here on purpose: client components may import
 * the types and defaults, while the secret data (net prices, settings) is only
 * ever read in `admin-pricing.ts` (server-only).
 */
import { z } from 'zod';
import { getPriceUnit, isValidCollection, type PriceUnit } from '@/types/products';

export interface PricingSettings {
    surchargePct: number;
    vatPct: number;
    defaultMargin: number;
    categoryMargins: Record<string, number>;
    transport: Record<PriceUnit, number>;
}

export interface ProductCost {
    slug: string;
    sku: string;
    net: number;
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
    transport: { m2: 0, piece: 0, pack: 0 },
};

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
});

export function marginFor(settings: PricingSettings, collection: string): number {
    return settings.categoryMargins[collection] ?? settings.defaultMargin;
}

/** Shop price incl. VAT, rounded to 2 decimals (no "nice" rounding yet). */
export function calculateShopPrice(
    cost: Pick<ProductCost, 'net' | 'priceUnit'>,
    settings: PricingSettings,
    collection: string
): number {
    const transport = settings.transport[getPriceUnit(cost)] ?? 0;
    const raw =
        (cost.net * (1 + settings.surchargePct / 100) + transport) *
        marginFor(settings, collection) *
        (1 + settings.vatPct / 100);
    return Math.round(raw * 100) / 100;
}

/** True when the shop price is more than 10% above RRP incl. VAT. */
export function rrpWarning(shopPriceInclVat: number, rrp: number | undefined, vatPct: number): boolean {
    if (!rrp || rrp <= 0) return false;
    return shopPriceInclVat > rrp * (1 + vatPct / 100) * 1.1;
}
