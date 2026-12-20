/**
 * Archives the retired Floer products.
 *  1. Firestore: every `products` doc with collection in (click-vinyl, glue-down-vinyl) or brand == 'floer'
 *     is copied to `products-archive/{same id}` (+ archivedAt, archivedFrom), read back and checked,
 *     and only then deleted from `products`.
 *  2. Storage images are not touched.
 *
 * Why: the site never reads `products-archive`, and Firestore rules deny clients on it (catch-all in firestore.rules),
 * so the data is kept (rollback, history) without any public exposure.
 * Dry run by default. Nothing is written without --write. Stops on the first error.
 *
 *   npx tsx scripts/ter-hurne/archive-floer.ts           # dry run
 *   npx tsx scripts/ter-hurne/archive-floer.ts --write   # apply
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { db } from './firebase';

const write = process.argv.includes('--write');
const BACKUP_PATH = 'tmp/scraper/floer-backup-before-archive.json';
const RETIRED_COLLECTIONS = ['click-vinyl', 'glue-down-vinyl'];

async function main() {
    console.log(write ? 'MODE: WRITE' : 'MODE: dry run (no changes). Add --write to apply.');

    // Two queries (no composite index needed), merged by id: a doc can match both.
    const [byCollection, byBrand] = await Promise.all([
        db.collection('products').where('collection', 'in', RETIRED_COLLECTIONS).get(),
        db.collection('products').where('brand', '==', 'floer').get(),
    ]);
    const docs = new Map<string, FirebaseFirestore.QueryDocumentSnapshot>();
    [...byCollection.docs, ...byBrand.docs].forEach((d) => docs.set(d.id, d));

    const perCollection: Record<string, number> = {};
    const perBrand: Record<string, number> = {};
    for (const d of docs.values()) {
        const data = d.data();
        perCollection[data.collection] = (perCollection[data.collection] ?? 0) + 1;
        const brand = data.brand ?? '(none)';
        perBrand[brand] = (perBrand[brand] ?? 0) + 1;
    }

    const archiveRefs = [...docs.keys()].map((id) => db.collection('products-archive').doc(id));
    const archived = archiveRefs.length ? await db.getAll(...archiveRefs) : [];
    const alreadyArchived = archived.filter((s) => s.exists).length;

    console.log(`Unique Floer docs in products: ${docs.size}`);
    console.log('  by collection:', perCollection);
    console.log('  by brand:', perBrand);
    console.log(`  already in products-archive: ${alreadyArchived}`);
    console.log('  first ids:', [...docs.keys()].slice(0, 5));

    if (!write) {
        console.log('Dry run done. Nothing was written.');
        return;
    }

    // 1) Backup of every doc that will be touched, before any write.
    mkdirSync(dirname(BACKUP_PATH), { recursive: true });
    const backup = [...docs.values()].map((d) => ({ id: d.id, data: d.data() }));
    writeFileSync(BACKUP_PATH, JSON.stringify(backup, null, 2), 'utf8');
    console.log(`Backup saved: ${BACKUP_PATH} (${backup.length} docs)`);

    // 2) One doc at a time: copy, read back, verify, and only then delete the original.
    let moved = 0;
    for (const d of docs.values()) {
        const data = d.data();
        const target = db.collection('products-archive').doc(d.id);
        await target.set({ ...data, archivedAt: new Date().toISOString(), archivedFrom: 'products' });
        const copy = (await target.get()).data();
        const expectedFields = Object.keys(data).length + 2;
        if (!copy || Object.keys(copy).length !== expectedFields) {
            throw new Error(`Verify failed for ${d.id}: expected ${expectedFields} fields, got ${copy ? Object.keys(copy).length : 0}`);
        }
        await d.ref.delete();
        moved++;
    }
    console.log(`Archived and deleted ${moved} docs.`);
}

main().catch((err) => {
    console.error('STOPPED on error:', err);
    process.exit(1);
});
