import fs from 'node:fs';
import zlib from 'node:zlib';
import type { APIRequestContext } from '@playwright/test';
import { loadArticleNumbers } from './price-lists';
import { paths, SITEMAP_URL } from './paths';
import { openSession } from './session';

async function fetchText(request: APIRequestContext, url: string): Promise<string> {
    const res = await request.get(url);
    if (!res.ok()) throw new Error(`${res.status()} for ${url}`);
    const body = await res.body();
    // The parts are real .gz files, so the body can be gzip bytes (magic 1f 8b).
    const isGzip = body.length > 2 && body[0] === 0x1f && body[1] === 0x8b;
    return (isGzip ? zlib.gunzipSync(body) : body).toString('utf8');
}

function locs(xml: string): string[] {
    return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
}

export function loadUrlMap(): Record<string, string> {
    if (!fs.existsSync(paths.urlsFile)) {
        console.error('No urls.json. Run first: npx tsx scripts/ter-hurne/scrape.ts urls');
        process.exit(1);
    }
    return JSON.parse(fs.readFileSync(paths.urlsFile, 'utf8'));
}

export async function runUrls(): Promise<void> {
    const wanted = loadArticleNumbers();
    const { browser, context, loggedIn } = await openSession({ requireLogin: false });
    try {
        // Visit the home page first so the site sets its cookies (else sitemap redirect-loops).
        const warm = await context.newPage();
        await warm.goto(SITEMAP_URL.replace('/sitemap.xml', ''), { waitUntil: 'domcontentloaded' });
        await warm.close();

        const index = await fetchText(context.request, SITEMAP_URL);
        const parts = locs(index);
        const allUrls: string[] = [];
        if (parts.some((u) => u.includes('.xml'))) {
            for (const part of parts) {
                allUrls.push(...locs(await fetchText(context.request, part)));
            }
        } else {
            allUrls.push(...parts);
        }

        const productRe = /\/en\/[^/]+\/(110\d{7})\/?$/;
        const map: Record<string, string> = {};
        let productCount = 0;
        for (const url of allUrls) {
            const m = url.match(productRe);
            if (!m) continue;
            productCount++;
            if (wanted.has(m[1])) map[m[1]] = url;
        }

        fs.mkdirSync(paths.scraperDir, { recursive: true });
        fs.writeFileSync(paths.urlsFile, JSON.stringify(map, null, 2));

        const missing = [...wanted.values()].filter((e) => !map[e.articleNo]);
        console.log(`Logged-in session used: ${loggedIn}`);
        console.log(`Sitemap URLs: ${allUrls.length}, product URLs: ${productCount}`);
        console.log(`Price-list articles: ${wanted.size}, matched: ${Object.keys(map).length}, missing: ${missing.length}`);
        for (const e of missing) console.log(`  missing ${e.articleNo}  ${e.name}  (${e.file})`);
    } finally {
        await browser.close();
    }
}
