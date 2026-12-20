import fs from 'node:fs';
import path from 'node:path';
import { extractProduct, type ScrapedProduct } from './extract';
import { MAX_ERRORS_IN_ROW, PAUSE_MS, paths } from './paths';
import { loadArticleNumbers } from './price-lists';
import { openSession } from './session';
import { loadUrlMap } from './sitemap';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const outFile = (no: string) => path.join(paths.outputDir, `${no}.json`);

export async function runDump(opts: { only?: string[] }): Promise<void> {
    const urls = loadUrlMap();
    const list = opts.only ?? [];
    if (!list.length) {
        console.error('dump needs --only=articleNo,articleNo');
        process.exit(1);
    }
    fs.mkdirSync(paths.scratchDir, { recursive: true });
    const { browser, context, loggedIn } = await openSession({ requireLogin: false });
    try {
        const page = await context.newPage();
        for (const no of list) {
            const url = urls[no];
            if (!url) {
                console.log(`${no}: no URL`);
                continue;
            }
            await page.goto(url, { waitUntil: 'networkidle' });
            const file = path.join(paths.scratchDir, `${no}${loggedIn ? '-auth' : ''}.html`);
            fs.writeFileSync(file, await page.content());
            console.log(`saved ${file}`);
        }
    } finally {
        await browser.close();
    }
}

type Row = { articleNo: string; found: boolean; name: string; listPrice: string; unit: string; images: string; specs: string; descriptionChars: string; error: string };

const csvCell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

// Built from disk (not from this run's memory) so earlier runs and resumed runs are all counted.
function writeSummary(articleNos: string[], urls: Record<string, string>, errors: Record<string, string>): void {
    const names = loadArticleNumbers();
    const rows: Row[] = articleNos.map((no) => {
        const file = outFile(no);
        const p: ScrapedProduct | null = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
        return {
            articleNo: no,
            found: Boolean(urls[no]),
            name: p?.name ?? names.get(no)?.name ?? '',
            listPrice: String(p?.priceList.listPrice ?? names.get(no)?.listPrice ?? ''),
            unit: p?.priceList.unit ?? names.get(no)?.unit ?? '',
            images: p ? String(p.images.length) : '',
            specs: p ? String(Object.keys(p.specs).length) : '',
            descriptionChars: p ? String(p.description?.length ?? 0) : '',
            error: errors[no] ?? (p ? '' : urls[no] ? 'not scraped yet' : 'no URL'),
        };
    });
    const header = Object.keys(rows[0] ?? { articleNo: 1 });
    const lines = [header.join(','), ...rows.map((r) => header.map((h) => csvCell(String(r[h as keyof Row]))).join(','))];
    fs.writeFileSync(paths.summaryCsv, lines.join('\n'));
    const ok = rows.filter((r) => r.images !== '').length;
    console.log(`Summary: ${rows.length} articles, ${ok} with JSON, ${rows.length - ok} without. File: ${paths.summaryCsv}`);
}

export async function runScrape(opts: { only?: string[]; limit?: number; force: boolean }): Promise<void> {
    const urls = loadUrlMap();
    const entries = loadArticleNumbers();
    const all = opts.only ?? [...entries.keys()];
    const targets = opts.limit ? all.slice(0, opts.limit) : all;
    fs.mkdirSync(paths.outputDir, { recursive: true });

    // Public pages only: the login is optional and not used for scraping any more.
    const { browser, context } = await openSession({ requireLogin: false });
    const page = await context.newPage();
    const errors: Record<string, string> = {};
    let done = 0;
    let skipped = 0;
    let inRow = 0;

    try {
        for (const no of targets) {
            if (!opts.force && fs.existsSync(outFile(no))) {
                skipped++;
                continue;
            }
            const url = urls[no];
            const entry = entries.get(no);
            if (!url || !entry) {
                errors[no] = !entry ? 'not in price lists' : 'no URL';
                continue;
            }

            let lastErr = '';
            let product: ScrapedProduct | null = null;
            for (let attempt = 1; attempt <= 2 && !product; attempt++) {
                try {
                    await page.goto(url, { waitUntil: 'networkidle' });
                    product = await extractProduct(page, entry, url);
                    if (!product.name) throw new Error('page has no product name (blocked?)');
                } catch (e) {
                    product = null;
                    lastErr = e instanceof Error ? e.message : String(e);
                    if (attempt === 1) await sleep(PAUSE_MS);
                }
            }

            if (product) {
                fs.writeFileSync(outFile(no), JSON.stringify(product, null, 2));
                done++;
                inRow = 0;
                console.log(`ok   ${no}  ${product.name}`);
            } else {
                errors[no] = lastErr;
                inRow++;
                console.log(`FAIL ${no}  ${lastErr}`);
                if (inRow >= MAX_ERRORS_IN_ROW) {
                    console.log(`Stopping: ${MAX_ERRORS_IN_ROW} errors in a row.`);
                    break;
                }
            }
            await sleep(PAUSE_MS);
        }
    } finally {
        await browser.close();
    }

    console.log(`Done: ${done} scraped, ${skipped} skipped (already had a file), ${Object.keys(errors).length} errors.`);
    writeSummary(targets, urls, errors);
}
