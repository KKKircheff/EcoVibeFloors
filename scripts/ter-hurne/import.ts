/**
 * Ter Hürne import: scraped JSON -> Firestore product drafts, product-costs, Storage images.
 *
 *   npx tsx scripts/ter-hurne/import.ts                          dry run (default): report + plan only
 *   npx tsx scripts/ter-hurne/import.ts --proof-images=ARTICLE   dry run + download/resize ONE product locally
 *   npx tsx scripts/ter-hurne/import.ts --write [--only=a,b] [--limit=N] [--skip-images]   real write
 *
 * The dry run reads Firestore and Storage (read only). Nothing is written without --write.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { FieldValue } from 'firebase-admin/firestore';
import { mergePricingSettings } from '@/lib/pricing/calculate';
import { toStorageCollection } from '@/lib/utils/storageCollection';
import { bucket, db } from './firebase';
import type { ScrapedProduct } from './extract';
import { mapProduct, stripUndefined, type MappedProduct } from './import-map';
import {
    averageProcessedBytes,
    listStoragePaths,
    processImage,
    uploadImage,
    type ProcessedImage,
} from './import-images';
import { paths } from './paths';

// ── CLI args ────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const value = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.split('=').slice(1).join('=');
const WRITE = flag('write');
const SKIP_IMAGES = flag('skip-images');
const ONLY = value('only')?.split(',').map((s) => s.trim()).filter(Boolean);
const LIMIT = value('limit') ? Number(value('limit')) : undefined;
const PROOF = value('proof-images');
const reportFile = path.join(paths.scraperDir, 'import-report.md');
const planFile = path.join(paths.scraperDir, 'import-plan.json');

type Action = 'create' | 'hywood-match' | 'exists-skip';
type Existing = {
    id: string;
    sku?: string;
    collection?: string;
    importedByUs: boolean;
    old: Record<string, unknown>;
};
type PlanItem = {
    m: MappedProduct;
    action: Action;
    costSlug: string;
    patch?: Record<string, unknown>;
    old?: Record<string, unknown>;
    // Images this run would touch. Empty for matched Hywood (their images stay as they are).
    images: MappedProduct['images'];
    toUpload: MappedProduct['images'];
};

const CATALOGUE_FIELDS = ['brand', 'productLine', 'series', 'designFamily', 'origin', 'priceUnit'] as const;
const mb = (b: number) => `${(b / 1024 / 1024).toFixed(1)} MB`;
const kb = (b: number) => `${(b / 1024).toFixed(0)} KB`;
const count = <T,>(items: T[], key: (t: T) => string) => {
    const out: Record<string, number> = {};
    for (const i of items) out[key(i)] = (out[key(i)] ?? 0) + 1;
    return out;
};
const table = (title: string, c: Record<string, number>) =>
    `### ${title}\n\n| Value | Count |\n|---|---|\n${Object.entries(c)
        .sort()
        .map(([k, v]) => `| ${k} | ${v} |`)
        .join('\n')}\n`;

async function readScraped(): Promise<ScrapedProduct[]> {
    const files = (await fs.readdir(paths.outputDir)).filter((f) => f.endsWith('.json')).sort();
    return Promise.all(files.map(async (f) => JSON.parse(await fs.readFile(path.join(paths.outputDir, f), 'utf8'))));
}

async function readExisting() {
    const snap = await db
        .collection('products')
        .select('sku', 'collection', 'pattern', 'brand', 'productLine', 'series', 'designFamily', 'origin', 'priceUnit', 'metadata.dataSource')
        .get();
    const byId = new Map<string, Existing>();
    const bySku = new Map<string, Existing>();
    for (const d of snap.docs) {
        const data = d.data();
        const e: Existing = {
            id: d.id,
            sku: data.sku ? String(data.sku) : undefined,
            collection: data.collection,
            importedByUs: data.metadata?.dataSource === 'ter-hurne-import',
            old: Object.fromEntries(CATALOGUE_FIELDS.map((f) => [f, data[f]])),
        };
        byId.set(d.id, e);
        if (e.sku) bySku.set(e.sku, e);
    }
    return { byId, bySku };
}

async function storagePathsFor(items: PlanItem[]) {
    const prefixes = [...new Set(items.filter((i) => i.images.length).map((i) => `products/${toStorageCollection(i.m.collection)}/`))];
    const found = new Set<string>();
    let failed: string | null = null;
    for (const p of prefixes) {
        try {
            for (const f of await listStoragePaths(bucket, p)) found.add(f);
        } catch (e) {
            failed = (e as Error).message;
        }
    }
    return { found, failed };
}

const storageDir = (m: MappedProduct) => `products/${toStorageCollection(m.collection)}/${m.pattern}/${m.articleNo}`;

async function main() {
    const all = await readScraped();
    const allSkus = new Set(all.map((s) => s.articleNo));
    let selected = ONLY ? all.filter((s) => ONLY.includes(s.articleNo)) : all;
    if (LIMIT) selected = selected.slice(0, LIMIT);

    const settingsSnap = await db.doc('settings/pricing').get();
    const settings = mergePricingSettings(settingsSnap.exists ? settingsSnap.data() : undefined);
    const { byId, bySku } = await readExisting();

    // ── Build the plan ───────────────────────────────────────────────────────
    const items: PlanItem[] = selected.map((s) => {
        const m = mapProduct(s, settings);
        const existing = byId.get(m.slug) ?? bySku.get(m.articleNo);
        if (!existing) {
            return { m, action: 'create', costSlug: m.slug, images: m.images, toUpload: [] };
        }
        if (existing.collection === 'hybrid-wood' && m.collection === 'hybrid-wood') {
            // Never touch slug, texts, images, pattern or price of the hand-written Hywood docs.
            const patch = stripUndefined(Object.fromEntries(CATALOGUE_FIELDS.map((f) => [f, m.product[f]])));
            return { m, action: 'hywood-match', costSlug: existing.id, patch, old: existing.old, images: [], toUpload: [] };
        }
        // Existing doc stays as it is. Re-run safety: if our own import made it, finish its missing images.
        return { m, action: 'exists-skip', costSlug: existing.id, images: existing.importedByUs ? m.images : [], toUpload: [] };
    });

    // ── Images: what is already in Storage ───────────────────────────────────
    const storage = SKIP_IMAGES ? { found: new Set<string>(), failed: null } : await storagePathsFor(items);
    for (const it of items) {
        it.toUpload = it.images.filter(
            (img) =>
                !storage.found.has(`${storageDir(it.m)}/full/${img.file}`) ||
                !storage.found.has(`${storageDir(it.m)}/thumbnail/${img.file}`)
        );
    }

    // ── Proof: download + resize ONE product locally, no upload ───────────────
    const proof: { articleNo: string; urls: number; results: ProcessedImage[] } | null = PROOF ? { articleNo: PROOF, urls: 0, results: [] } : null;
    if (proof) {
        const s = all.find((x) => x.articleNo === proof.articleNo);
        if (!s) throw new Error(`--proof-images: article ${proof.articleNo} not in scrape`);
        proof.urls = s.images.length;
        for (const img of mapProduct(s, settings).images) proof.results.push(await processImage(proof.articleNo, img));
    }

    // ── Write mode ───────────────────────────────────────────────────────────
    if (WRITE) await writeAll(items);

    // ── Report ───────────────────────────────────────────────────────────────
    const avg = await averageProcessedBytes();
    const imagesInPlan = items.reduce((n, i) => n + i.images.length, 0);
    const toUpload = items.reduce((n, i) => n + i.toUpload.length, 0);
    const matched = items.filter((i) => i.action === 'hywood-match');
    const discontinued = [...byId.values()].filter((e) => e.collection === 'hybrid-wood' && e.sku && !allSkus.has(e.sku));
    const warnings = items.flatMap((i) => i.m.warnings);
    const uniqueAll = all.reduce((n, s) => n + new Set(mapProduct(s, settings).images.map((i) => i.file)).size, 0);
    const urlEntries = all.reduce((n, s) => n + s.images.length, 0);

    const ash = items.find((i) => i.m.articleNo === '1101281302');
    const ashLine = ash
        ? `Ash Abisko 1101281302: action **${ash.action}**, doc \`${ash.costSlug}\`, patch ${JSON.stringify(ash.patch ?? {})}, ` +
          `list ${ash.m.cost.listPrice}, net **${ash.m.cost.net}**, rrp **${ash.m.cost.rrp}**, images planned ${ash.images.length}`
        : 'Ash Abisko 1101281302 is not in this selection.';

    const samplePicks = ['parquet', 'lvt', 'spc', 'wall-panels', 'room-divider']
        .map((c) => items.find((i) => i.action === 'create' && i.m.collection === c))
        .filter((i): i is PlanItem => !!i);
    const short = (m: MappedProduct) => {
        const p = m.product as { specifications?: { general?: Record<string, string> }; i18n?: { en?: { description?: string } } };
        const copy = stripUndefined(m.product) as typeof p & Record<string, unknown>;
        if (copy.specifications?.general) copy.specifications.general = { '(raw specs)': `${Object.keys(p.specifications!.general!).length} keys, full copy in import-plan.json` };
        if (copy.i18n?.en?.description) copy.i18n.en.description = copy.i18n.en.description.slice(0, 120);
        return copy;
    };

    const md: string[] = [];
    md.push(`# Ter Hürne import — ${WRITE ? 'WRITE RUN' : 'dry run'}`, '');
    md.push(`Generated ${new Date().toISOString()}. Products in this run: **${items.length}** of ${all.length} scraped.`);
    md.push(`Pricing settings: ${settingsSnap.exists ? 'settings/pricing doc' : 'defaults (no doc yet)'}; discount groups ${JSON.stringify(settings.discountGroups)}.`, '');
    md.push('## Check: Ash Abisko', '', ashLine, '');
    md.push('## Actions', '', table('Action', count(items, (i) => i.action)));
    md.push(table('Collection', count(items, (i) => i.m.collection)));
    md.push(table('Pattern', count(items, (i) => i.m.pattern)));
    md.push(table('Collection / line / series', count(items, (i) => `${i.m.collection} / ${i.m.productLine} / ${i.m.series ?? '-'}`)));
    md.push(table('Discount group', count(items, (i) => i.m.discountGroup)));
    md.push(table('Price unit', count(items, (i) => i.m.priceUnit)));
    md.push(table('Installation system', count(items, (i) => i.m.installationSystem)));
    md.push('## Existing Hywood', '');
    md.push(`Matched by sku (catalogue fields + cost doc only): **${matched.length}**.`, '');
    if (matched.length) {
        md.push('| Article | Doc | brand old → new | productLine old → new |', '|---|---|---|---|');
        for (const i of matched.slice(0, 10)) md.push(`| ${i.m.articleNo} | ${i.costSlug} | ${i.old?.brand ?? '-'} → ${i.patch?.brand} | ${i.old?.productLine ?? '-'} → ${i.patch?.productLine} |`);
        if (matched.length > 10) md.push(`| … | ${matched.length - 10} more in import-plan.json | | |`);
        md.push('');
    }
    md.push(`In Firestore but NOT in the price list (maybe discontinued, left untouched): **${discontinued.length}**`, '');
    for (const e of discontinued) md.push(`- ${e.id} (sku ${e.sku})`);
    md.push('', '## Images', '');
    md.push(`- Scrape: ${urlEntries} URL entries = **${uniqueAll} unique images** over all ${all.length} products (de-duplicated on URL without \`?ts=\`, with \`%20\` decoded).`);
    md.push(`- In this plan (new products, plus re-run safety): ${imagesInPlan} images. Matched Hywood images are skipped.`);
    md.push(`- Already in Storage: ${imagesInPlan - toUpload}. To upload: **${toUpload}** (each as full + thumbnail).`);
    if (storage.failed) md.push(`- WARNING: could not list Storage (${storage.failed}). All images counted as missing.`);
    if (SKIP_IMAGES) md.push('- `--skip-images` is on: nothing counted as in Storage.');
    if (avg) {
        md.push(`- Average processed size (full + thumbnail) from ${avg.count} local test images: ${kb(avg.avg)} per image.`);
        md.push(`- **Estimated Storage to add: ${mb(avg.avg * toUpload)}** for ${toUpload} images (estimate from the local sample, not exact).`);
    } else {
        md.push('- Estimated Storage size: no local sample yet. Run with `--proof-images=<articleNo>` first.');
    }
    if (proof) {
        md.push('', `### Image proof (local only, nothing uploaded): ${proof.articleNo}`, '');
        md.push(`${proof.urls} URLs in the scrape → ${proof.results.length} unique images. Files in \`tmp/scraper/images/${proof.articleNo}/\`.`, '');
        md.push('| File | Full | Thumbnail |', '|---|---|---|');
        for (const r of proof.results) md.push(`| ${r.file} | ${kb(r.fullBytes)} | ${kb(r.thumbBytes)} |`);
        const tf = proof.results.reduce((n, r) => n + r.fullBytes, 0);
        const tt = proof.results.reduce((n, r) => n + r.thumbBytes, 0);
        md.push(`| **Total** | **${kb(tf)}** | **${kb(tt)}** |`);
    }
    md.push('', '## Mapping warnings', '', warnings.length ? warnings.map((w) => `- ${w}`).join('\n') : 'None.', '');
    md.push('## Sample product docs (5)', '');
    for (const i of samplePicks) md.push(`### ${i.m.slug}`, '', '```json', JSON.stringify(short(i.m), null, 2), '```', '');
    md.push('## Sample cost docs (5)', '', '| Slug | list | group | net | rrp | unit | shop price incl. VAT |', '|---|---|---|---|---|---|---|');
    for (const i of samplePicks) md.push(`| ${i.m.slug} | ${i.m.cost.listPrice} | ${i.m.discountGroup} | ${i.m.cost.net} | ${i.m.cost.rrp} | ${i.m.priceUnit} | ${i.m.product.price} |`);
    md.push('', '## Open points for the founder', '');
    md.push('- Wall-panel price lists have no unit. Rule used: pack shows m² → price per m², else per piece. Check the samples above.');
    md.push('- Matched Hywood docs get `brand: ter-hurne` (old value shown above).');
    md.push('- Water resistance code: `wetroom-safe` = excellent, else `Aqua protected` = good. This is my reading of the supplier flags.');

    await fs.mkdir(paths.scraperDir, { recursive: true });
    await fs.writeFile(reportFile, md.join('\n'), 'utf8');
    // The plan file holds cost data (net prices). It stays in git-ignored tmp/.
    await fs.writeFile(
        planFile,
        JSON.stringify(
            items.map((i) => ({
                articleNo: i.m.articleNo,
                action: i.action,
                slug: i.costSlug,
                collection: i.m.collection,
                pattern: i.m.pattern,
                imagesPlanned: i.images.length,
                imagesToUpload: i.toUpload.map((x) => x.file),
                patch: i.patch,
                product: i.action === 'create' ? i.m.product : undefined,
                cost: i.m.cost,
            })),
            null,
            2
        ),
        'utf8'
    );

    console.log(`${WRITE ? 'WRITE RUN done' : 'Dry run done'}: ${items.length} products, ${toUpload} images to upload.`);
    console.log(`Report: ${reportFile}\nPlan:   ${planFile}`);
}

async function writeAll(items: PlanItem[]) {
    let ops: (() => void)[] = [];
    let batch = db.batch();
    const flush = async () => {
        if (!ops.length) return;
        await batch.commit();
        batch = db.batch();
        ops = [];
    };
    const queue = async (fn: (b: typeof batch) => void) => {
        fn(batch);
        ops.push(() => {});
        if (ops.length >= 400) await flush();
    };

    for (const [n, it] of items.entries()) {
        // Images first: a crash leaves only extra files, and a re-run skips them.
        if (!SKIP_IMAGES) {
            for (const img of it.toUpload) {
                const p = await processImage(it.m.articleNo, img);
                await uploadImage(bucket, p.fullPath, `${storageDir(it.m)}/full/${img.file}`);
                await uploadImage(bucket, p.thumbPath, `${storageDir(it.m)}/thumbnail/${img.file}`);
            }
        }
        if (it.action === 'create') {
            await queue((b) => b.set(db.collection('products').doc(it.m.slug), stripUndefined(it.m.product)));
        } else if (it.action === 'hywood-match') {
            await queue((b) => b.update(db.collection('products').doc(it.costSlug), it.patch as Record<string, unknown>));
        }
        await queue((b) =>
            b.set(db.collection('product-costs').doc(it.costSlug), { ...stripUndefined(it.m.cost), slug: it.costSlug, updatedAt: FieldValue.serverTimestamp() })
        );
        if ((n + 1) % 25 === 0) console.log(`  ${n + 1}/${items.length}`);
    }
    await flush();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
