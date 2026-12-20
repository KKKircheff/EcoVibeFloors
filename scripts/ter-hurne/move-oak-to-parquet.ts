/**
 * Moves the DIG oak products into the parquet category:
 *  1. Firestore: every doc with collection == 'oak' gets collection = 'parquet' (nothing else changes).
 *  2. Storage: every file under products/oak/ is COPIED to products/parquet/ (never moved, never deleted),
 *     so the old files stay as a rollback copy.
 *
 * Why: product.collection must equal the route folder (/parquet).
 * Dry run by default. Nothing is written without --write. Stops on the first error.
 *
 *   npx tsx scripts/ter-hurne/move-oak-to-parquet.ts           # dry run
 *   npx tsx scripts/ter-hurne/move-oak-to-parquet.ts --write   # apply
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { db, bucket } from './firebase';

const write = process.argv.includes('--write');
const OLD_PREFIX = 'products/oak/';
const NEW_PREFIX = 'products/parquet/';
const BACKUP_PATH = 'tmp/scraper/oak-backup-before-parquet.json';

async function main() {
    console.log(write ? 'MODE: WRITE' : 'MODE: dry run (no changes). Add --write to apply.');

    const snap = await db.collection('products').where('collection', '==', 'oak').get();
    console.log(`Firestore: ${snap.size} docs with collection == 'oak'`);

    // Only real files: Storage may list "folder" placeholder objects that end with a slash.
    const [oldFiles] = await bucket.getFiles({ prefix: OLD_PREFIX });
    const files = oldFiles.filter((f) => !f.name.endsWith('/'));

    const toCopy: string[] = [];
    const skipped: string[] = [];
    for (const f of files) {
        const target = NEW_PREFIX + f.name.slice(OLD_PREFIX.length);
        const [exists] = await bucket.file(target).exists();
        (exists ? skipped : toCopy).push(f.name);
    }
    console.log(`Storage: ${files.length} files under ${OLD_PREFIX}`);
    console.log(`  to copy: ${toCopy.length}`);
    console.log(`  skipped (already in ${NEW_PREFIX}): ${skipped.length}`);

    if (!write) {
        console.log('Dry run done. Nothing was written.');
        return;
    }

    // 1) Backup of every doc that will be touched, before any write.
    mkdirSync(dirname(BACKUP_PATH), { recursive: true });
    const backup = snap.docs.map((d) => ({ id: d.id, data: d.data() }));
    writeFileSync(BACKUP_PATH, JSON.stringify(backup, null, 2), 'utf8');
    console.log(`Backup saved: ${BACKUP_PATH} (${backup.length} docs)`);

    // 2) Copy images first: if a copy fails, no doc points at a missing file yet.
    let copied = 0;
    for (const name of toCopy) {
        await bucket.file(name).copy(NEW_PREFIX + name.slice(OLD_PREFIX.length));
        copied++;
    }
    console.log(`Copied ${copied} files.`);

    // 3) Flip the docs one by one.
    let updated = 0;
    for (const d of snap.docs) {
        await d.ref.update({ collection: 'parquet' });
        updated++;
    }
    console.log(`Updated ${updated} docs to collection 'parquet'.`);
}

main().catch((err) => {
    console.error('STOPPED on error:', err);
    process.exit(1);
});
