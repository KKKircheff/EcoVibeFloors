import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import type { getStorage } from 'firebase-admin/storage';
import { paths } from './paths';

export const imagesDir = path.join(paths.scraperDir, 'images');
const PAUSE_AFTER_DOWNLOAD_MS = 300;

export type ImageRef = { file: string; url: string };

// The scrape lists one image twice when the URL differs only in "?ts=" or in "%20" vs a space.
// Dedupe on the normalized URL and keep the first, so every file name is unique per product.
export function normalizeImages(images: { url: string }[]): ImageRef[] {
    const seen = new Set<string>();
    const out: ImageRef[] = [];
    for (const { url } of images) {
        const clean = decodeURIComponent(url.split('?')[0]);
        if (seen.has(clean)) continue;
        seen.add(clean);
        const base = clean.split('/').pop() ?? '';
        const file = base.replace(/\s+/g, '-');
        if (file) out.push({ file, url });
    }
    return out;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const exists = (p: string) => fs.access(p).then(() => true, () => false);

export type ProcessedImage = { file: string; fullPath: string; thumbPath: string; fullBytes: number; thumbBytes: number; downloaded: boolean };

/** Download (cached) and resize to full + thumbnail. Writes only under tmp/scraper/images. */
export async function processImage(articleNo: string, img: ImageRef): Promise<ProcessedImage> {
    const dir = path.join(imagesDir, articleNo);
    const origPath = path.join(dir, 'orig', img.file);
    const fullPath = path.join(dir, 'full', img.file);
    const thumbPath = path.join(dir, 'thumbnail', img.file);
    await Promise.all(['orig', 'full', 'thumbnail'].map((d) => fs.mkdir(path.join(dir, d), { recursive: true })));

    let downloaded = false;
    if (!(await exists(origPath))) {
        const res = await fetch(img.url.replace(/ /g, '%20'));
        if (!res.ok) throw new Error(`Download failed ${res.status}: ${img.url}`);
        await fs.writeFile(origPath, Buffer.from(await res.arrayBuffer()));
        downloaded = true;
    }

    if (!(await exists(fullPath))) {
        await sharp(origPath).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(fullPath);
    }
    if (!(await exists(thumbPath))) {
        await sharp(origPath).resize({ width: 400, withoutEnlargement: true }).webp({ quality: 75 }).toFile(thumbPath);
    }
    if (downloaded) await sleep(PAUSE_AFTER_DOWNLOAD_MS);

    return {
        file: img.file,
        fullPath,
        thumbPath,
        fullBytes: (await fs.stat(fullPath)).size,
        thumbBytes: (await fs.stat(thumbPath)).size,
        downloaded,
    };
}

/** Average processed bytes per image, read from the local cache. Null when the cache is empty. */
export async function averageProcessedBytes(): Promise<{ avg: number; count: number } | null> {
    let total = 0;
    let count = 0;
    let articles: string[] = [];
    try {
        articles = await fs.readdir(imagesDir);
    } catch {
        return null;
    }
    for (const a of articles) {
        for (const size of ['full', 'thumbnail']) {
            const dir = path.join(imagesDir, a, size);
            const files = await fs.readdir(dir).catch(() => [] as string[]);
            for (const f of files) {
                total += (await fs.stat(path.join(dir, f))).size;
                if (size === 'full') count++;
            }
        }
    }
    return count ? { avg: total / count, count } : null;
}

type BucketLike = ReturnType<ReturnType<typeof getStorage>['bucket']>;

/** All Storage paths under a prefix (read only). Used to skip images that are already uploaded. */
export async function listStoragePaths(bucket: BucketLike, prefix: string): Promise<Set<string>> {
    const [files] = await bucket.getFiles({ prefix });
    return new Set(files.map((f) => f.name));
}

export async function uploadImage(bucket: BucketLike, localPath: string, destination: string) {
    await bucket.upload(localPath, {
        destination,
        contentType: 'image/webp',
        metadata: { cacheControl: 'public, max-age=31536000' },
    });
}
