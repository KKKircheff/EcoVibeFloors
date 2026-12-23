/**
 * Makes the light copies (640 and 1200 px) of every product photo in Storage. See lib/images/lightCopies.ts.
 * Only adds what is missing; never touches an original. Run it after every upload of new photos,
 * otherwise the site asks for copies that do not exist.
 *
 *   npm run images:light:dry            count what is missing
 *   npm run images:light                make the missing copies
 *   npm run images:light -- --prefix=products/spc/   only one folder
 *   npm run images:light -- --force     make all again (originals replaced under the same name)
 */
import sharp from 'sharp';
import { bucket } from '../ter-hurne/firebase';
import { LIGHT_WIDTHS, lightCopyPath, type LightWidth } from '../../lib/images/lightCopies';

const QUALITY = 80;
const PARALLEL = 12;
const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');
const prefix = process.argv.find((a) => a.startsWith('--prefix='))?.slice('--prefix='.length) ?? 'products/';

type Job = { source: string; targets: { path: string; width: LightWidth }[] };

async function run(job: Job): Promise<number> {
    const [original] = await bucket.file(job.source).download();
    let bytes = 0;
    for (const { path, width } of job.targets) {
        const resized = await sharp(original).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toBuffer();
        // A small, already compressed original can grow when encoded again: keep the original bytes then.
        const useOriginal = resized.length >= original.length && /\.webp$/i.test(job.source);
        const body = useOriginal ? original : resized;
        await bucket.file(path).save(body, {
            resumable: false,
            contentType: 'image/webp',
            metadata: { cacheControl: 'public, max-age=31536000' },
        });
        bytes += body.length;
    }
    return bytes;
}

async function main() {
    const [files] = await bucket.getFiles({ prefix });
    const names = new Set(files.map((f) => f.name));
    const jobs: Job[] = [];
    for (const source of names) {
        const targets = LIGHT_WIDTHS.map((width) => ({ width, path: lightCopyPath(source, width) }))
            .filter((t): t is { width: LightWidth; path: string } => t.path !== null && (force || !names.has(t.path)));
        if (targets.length) jobs.push({ source, targets });
    }
    const copies = jobs.reduce((n, j) => n + j.targets.length, 0);
    console.log(`${names.size} files, ${jobs.length} photos need copies, ${copies} copies to make`);
    if (dryRun || !jobs.length) return;

    let next = 0;
    let done = 0;
    let bytes = 0;
    const failed: string[] = [];
    await Promise.all(Array.from({ length: PARALLEL }, async () => {
        while (next < jobs.length) {
            const job = jobs[next++];
            try {
                const added = await run(job); // not `bytes += await`: parallel workers would overwrite each other's sum
                bytes += added;
            } catch (error) {
                failed.push(`${job.source}: ${error instanceof Error ? error.message : error}`);
            }
            if (++done % 250 === 0) console.log(`${done}/${jobs.length} photos, ${(bytes / 1e6).toFixed(0)} MB`);
        }
    }));
    console.log(`Done: ${done - failed.length} photos, ${(bytes / 1e6).toFixed(0)} MB added, ${failed.length} failed`);
    failed.forEach((f) => console.error(f));
    if (failed.length) process.exitCode = 1;
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
