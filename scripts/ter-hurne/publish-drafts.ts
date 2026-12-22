/**
 * Go-live: metadata.status 'draft' -> 'published' on the Ter Hürne products.
 * Why: production always hides drafts (lib/products/visibility.ts), so new categories are empty until this runs.
 * The status sits in `metadata.status`, not at the top level of the doc.
 * --write saves the ids first; --undo sets exactly those ids back to draft.
 * After it runs, the static pages must be rebuilt (deploy) to show the change.
 *
 *   npx tsx scripts/ter-hurne/publish-drafts.ts            # dry run
 *   npx tsx scripts/ter-hurne/publish-drafts.ts --write
 *   npx tsx scripts/ter-hurne/publish-drafts.ts --undo
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { db } from './firebase';

const write = process.argv.includes('--write');
const undo = process.argv.includes('--undo');
const BACKUP_PATH = 'tmp/scraper/drafts-before-publish.json';
const BATCH = 400;

async function setStatus(ids: string[], status: 'published' | 'draft') {
    for (let i = 0; i < ids.length; i += BATCH) {
        const batch = db.batch();
        // Dotted path: changes only this field and keeps the rest of `metadata`.
        for (const id of ids.slice(i, i + BATCH)) {
            batch.update(db.collection('products').doc(id), { 'metadata.status': status });
        }
        await batch.commit();
    }
}

async function main() {
    if (undo) {
        const ids: string[] = JSON.parse(readFileSync(BACKUP_PATH, 'utf8')).ids;
        await setStatus(ids, 'draft');
        console.log(`UNDO: ${ids.length} products are draft again.`);
        return;
    }

    console.log(write ? 'MODE: WRITE' : 'MODE: dry run (no changes). Add --write to apply.');
    const all = await db.collection('products').get();
    const drafts = all.docs.filter((d) => d.data().metadata?.status === 'draft');
    const foreign = drafts.filter((d) => d.data().brand !== 'ter-hurne');
    if (foreign.length) throw new Error(`Drafts of another brand: ${foreign.map((d) => d.id).join(', ')}`);

    const per: Record<string, number> = {};
    for (const d of drafts) per[d.data().collection] = (per[d.data().collection] ?? 0) + 1;
    console.log(`Drafts: ${drafts.length}`, per);

    const incomplete = drafts.filter((d) => {
        const x = d.data();
        return !x.images?.length || !x.i18n?.bg?.name || !x.i18n?.en?.name;
    });
    console.log(`Without image or name: ${incomplete.length}`, incomplete.slice(0, 5).map((d) => d.id));
    // Buying prices must never be public. Any price-like field is shown here before the go-live.
    const priceKeys = new Set<string>();
    const walk = (value: unknown, path: string) => {
        if (!value || typeof value !== 'object') return;
        for (const [k, v] of Object.entries(value)) {
            const p = Array.isArray(value) ? path : `${path}.${k}`;
            if (/price|cost|net|discount/i.test(k)) priceKeys.add(p);
            walk(v, p);
        }
    };
    drafts.forEach((d) => walk(d.data(), ''));
    console.log('Price-like fields:', [...priceKeys]);
    if (!write || !drafts.length) return;

    // A second run must not replace the backup of the first one.
    if (existsSync(BACKUP_PATH)) throw new Error(`${BACKUP_PATH} exists. Move it away first.`);
    const ids = drafts.map((d) => d.id);
    mkdirSync(dirname(BACKUP_PATH), { recursive: true });
    writeFileSync(BACKUP_PATH, JSON.stringify({ at: new Date().toISOString(), ids }, null, 2));
    await setStatus(ids, 'published');

    const after = await db.collection('products').get();
    const left = after.docs.filter((d) => d.data().metadata?.status === 'draft').length;
    console.log(`Published ${ids.length}. Drafts left: ${left}. Backup: ${BACKUP_PATH}`);
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
