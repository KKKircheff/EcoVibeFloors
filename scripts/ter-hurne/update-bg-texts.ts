/**
 * Writes reviewed Bulgarian product texts (i18n.bg) from a plan file: { [productId]: full i18n.bg object }.
 * Only changed top-level fields are written, and only if the product text is still the one we reviewed.
 * --write saves the old fields first; --undo=<backup file> puts exactly those back.
 * The public pages are static: deploy after this to show the new texts.
 *
 *   npx tsx scripts/ter-hurne/update-bg-texts.ts --plan=<file> --base=<products export>   # dry run
 *   npx tsx scripts/ter-hurne/update-bg-texts.ts --plan=<file> --base=<products export> --write
 *   npx tsx scripts/ter-hurne/update-bg-texts.ts --undo=tmp/scraper/bg-texts-before-<time>.json
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { db } from './firebase';

type Fields = Record<string, unknown>;
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const readJson = (file: string) => JSON.parse(readFileSync(file, 'utf8'));
const write = process.argv.includes('--write');
const BATCH = 400;

async function setFields(changes: Record<string, Fields>) {
    const entries = Object.entries(changes);
    for (let i = 0; i < entries.length; i += BATCH) {
        const batch = db.batch();
        for (const [id, fields] of entries.slice(i, i + BATCH)) {
            const update = Object.fromEntries(Object.entries(fields).map(([k, v]) => [`i18n.bg.${k}`, v]));
            batch.update(db.collection('products').doc(id), update);
        }
        await batch.commit();
    }
}

async function main() {
    const undo = arg('undo');
    if (undo) {
        const old = readJson(undo) as Record<string, Fields>;
        await setFields(old);
        console.log(`UNDO: old texts of ${Object.keys(old).length} products are back.`);
        return;
    }
    const planFile = arg('plan');
    const baseFile = arg('base');
    if (!planFile || !baseFile) throw new Error('Give --plan=<file> and --base=<file>');
    const plan = readJson(planFile) as Record<string, Fields>;
    const base = new Map((readJson(baseFile) as { id: string; bg: Fields }[]).map((p) => [p.id, p.bg]));
    const products = await db.collection('products').select('i18n.bg').get();
    const before: Record<string, Fields> = {};
    const after: Record<string, Fields> = {};
    const count: Record<string, number> = {};
    const changedSince: string[] = [];
    for (const doc of products.docs) {
        const now = doc.data().i18n?.bg as Fields | undefined;
        const next = plan[doc.id];
        if (!now || !next) continue;
        for (const [key, value] of Object.entries(next)) {
            if (isDeepStrictEqual(value, now[key])) continue;
            // Somebody edited this field after the review: never overwrite it blindly.
            if (!isDeepStrictEqual(now[key], base.get(doc.id)?.[key])) {
                changedSince.push(`${doc.id}.${key}`);
                continue;
            }
            (before[doc.id] ??= {})[key] = now[key];
            (after[doc.id] ??= {})[key] = value;
            count[key] = (count[key] ?? 0) + 1;
        }
    }
    console.log(write ? 'MODE: WRITE' : 'MODE: dry run', 'products', Object.keys(after).length, count, 'skipped, edited since review:', changedSince);
    if (!write || Object.keys(after).length === 0) return;
    mkdirSync('tmp/scraper', { recursive: true });
    const file = `tmp/scraper/bg-texts-before-${Date.now()}.json`;
    writeFileSync(file, JSON.stringify(before, null, 1));
    await setFields(after);
    console.log(`Old texts: ${file}. Written: ${Object.keys(after).length}`);
}

main().then(() => process.exit(0)).catch((e) => { console.error(e.message); process.exit(1); });
