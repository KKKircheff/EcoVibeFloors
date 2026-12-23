/**
 * Writes the calculated shop price to every product that has a cost record. Same maths as the admin button.
 * --write saves the old prices first; --undo=<backup file> puts exactly those prices back.
 * The public pages are static: deploy after this to show the new prices.
 *
 *   npx tsx scripts/ter-hurne/recalculate-prices.ts            # dry run
 *   npx tsx scripts/ter-hurne/recalculate-prices.ts --write
 *   npx tsx scripts/ter-hurne/recalculate-prices.ts --undo=tmp/scraper/prices-before-<time>.json
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { db } from './firebase';
import { calculateShopPrice, effectiveNet, mergePricingSettings, type ProductCost } from '../../lib/pricing/calculate';

const write = process.argv.includes('--write');
const undoFile = process.argv.find((a) => a.startsWith('--undo='))?.slice(7);
const BATCH = 400;

async function setPrices(prices: Record<string, number>) {
    const entries = Object.entries(prices);
    for (let i = 0; i < entries.length; i += BATCH) {
        const batch = db.batch();
        for (const [id, price] of entries.slice(i, i + BATCH)) batch.update(db.collection('products').doc(id), { price });
        await batch.commit();
    }
}

async function main() {
    if (undoFile) {
        const old = JSON.parse(readFileSync(undoFile, 'utf8')) as Record<string, number>;
        await setPrices(old);
        console.log(`UNDO: ${Object.keys(old).length} old prices are back.`);
        return;
    }
    const [settingsDoc, costs, products] = await Promise.all([
        db.doc('settings/pricing').get(),
        db.collection('product-costs').get(),
        db.collection('products').select('collection', 'price').get(),
    ]);
    const settings = mergePricingSettings(settingsDoc.data());
    const byId = new Map(products.docs.map((d) => [d.id, d.data()]));
    const before: Record<string, number> = {};
    const after: Record<string, number> = {};
    const count: Record<string, number> = {};
    for (const doc of costs.docs) {
        const product = byId.get(doc.id);
        if (!product) continue;
        const cost = doc.data() as ProductCost;
        const price = calculateShopPrice({ ...cost, net: effectiveNet(cost, settings) }, settings, product.collection);
        if (!Number.isFinite(price) || price <= 0) throw new Error(`Bad price for ${doc.id}`);
        if (price === product.price) continue;
        before[doc.id] = product.price;
        after[doc.id] = price;
        count[product.collection] = (count[product.collection] ?? 0) + 1;
    }
    console.log(write ? 'MODE: WRITE' : 'MODE: dry run', 'transport', settings.transport, 'to change', Object.keys(after).length, count);
    if (!write || Object.keys(after).length === 0) return;
    mkdirSync('tmp/scraper', { recursive: true });
    const file = `tmp/scraper/prices-before-${Date.now()}.json`;
    writeFileSync(file, JSON.stringify(before, null, 1));
    await setPrices(after);
    console.log(`Old prices: ${file}. Written: ${Object.keys(after).length}`);
}

main().then(() => process.exit(0)).catch((e) => { console.error(e.message); process.exit(1); });
