/**
 * One command for the chat knowledge: products + pages → Mistral embeddings → Firestore `chat-knowledge`.
 *
 *   npm run chat:embed        (live: writes to Firestore)
 *   npm run chat:embed:dry    (no embedding calls, no writes; counts + sample texts)
 *   --only=products | --only=pages
 *
 * Old docs of a source that no longer exists are removed only inside `chat-knowledge`,
 * and only after the new docs are written.
 */

import 'dotenv/config';
import {initializeFirebaseAdmin, getFirestoreAdmin} from '@/lib/firebase/firebase-admin';
import {parseArgs, printHeader, removeStale, writeKnowledge} from './shared/embedding-utils';
import {buildProductChunks, LOCALES} from './embed-products';
import {buildPageChunks} from './embed-pages';

// Whole words only: BG "оцените", "прецените", "ценители" contain "цени" but are not prices.
const PRICE_WORDS = /€|\bEUR\b|\bprices?\b|(?<!\p{L})цен(а|ата|и|ите)(?!\p{L})/iu;

async function main() {
    const args = parseArgs(process.argv.slice(2));
    printHeader('Chat knowledge build', args);

    initializeFirebaseAdmin();
    const db = getFirestoreAdmin();
    let failed = false;

    if (args.only !== 'pages') {
        console.log('📦 Products\n');
        const {chunks, counts, skipped} = await buildProductChunks(db);
        for (const [category, perLocale] of Object.entries(counts)) {
            console.log(`  ${category}: ${LOCALES.map((l) => `${l}=${perLocale[l] ?? 0}`).join('  ')}`);
        }
        const perLocale = LOCALES.map((l) => `${l}=${chunks.filter((c) => c.locale === l).length}`).join('  ');
        console.log(`  TOTAL: ${chunks.length} chunks (${perLocale})`);
        if (skipped.length) {
            console.log(`\n  ⚠️  Skipped ${skipped.length} product(s):`);
            skipped.forEach((s) => console.log(`    - ${s}`));
        }

        if (args.dryRun) {
            const priceHits = chunks.filter((c) => PRICE_WORDS.test(c.text)).length;
            console.log(`\n  Texts with a price word or € sign: ${priceHits} (must be 0)`);
            for (const locale of LOCALES) {
                const sample = chunks.find((c) => c.locale === locale && c.category === 'spc') ?? chunks.find((c) => c.locale === locale);
                console.log(`\n--- SAMPLE ${locale.toUpperCase()} (${sample?.sourceUrl}) ---\n${sample?.text}\n--- END ---`);
            }
        } else {
            await writeKnowledge(db, chunks);
            const removed = await removeStale(db, 'product', new Set(chunks.map((c) => c.id)));
            console.log(`  Removed ${removed} stale product doc(s)`);
        }
        console.log();
    }

    if (args.only !== 'products') {
        console.log('📄 Pages\n');
        const {chunks, pagesOk, errors} = await buildPageChunks();
        console.log(`  Pages OK: ${LOCALES.map((l) => `${l}=${pagesOk[l] ?? 0}`).join('  ')}  → ${chunks.length} chunks`);

        if (errors.length) {
            failed = true;
            console.error(`\n❌ ${errors.length} page problem(s). Pages are NOT written or cleaned up:`);
            errors.forEach((e) => console.error(`  - ${e}`));
        } else if (!args.dryRun) {
            await writeKnowledge(db, chunks);
            const removed = await removeStale(db, 'page', new Set(chunks.map((c) => c.id)));
            console.log(`  Removed ${removed} stale page doc(s)`);
        }
    }

    console.log(args.dryRun ? '\nDry run done. Nothing was embedded or written.' : '\nDone.');
    process.exit(failed ? 1 : 0);
}

main().catch((error) => {
    console.error('\n❌ Error:', error);
    process.exit(1);
});
