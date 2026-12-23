/**
 * Server-side Firestore product queries using the Admin SDK.
 * Used in generateStaticParams and Server Components — never imported client-side.
 *
 * Firestore document ID = product slug (e.g. "oak-a0000120").
 * This enables O(1) lookups by slug on public product pages.
 */
import 'server-only';
import { cache } from 'react';
import { Timestamp } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebase-admin';
import { Product } from '@/types/products';
import { isPublicStatus, isRetiredProduct } from '@/lib/products/visibility';
import { PARQUET_SOURCE_COLLECTIONS } from '@/lib/products/catalogue';

const COLLECTION = 'products';

/**
 * Strip Firestore Timestamps (e.g. seededAt) from document data before passing
 * to Server/Client Components. Timestamps are not plain objects and will cause
 * "Only plain objects can be passed to Client Components" errors.
 */
function serialize(data: FirebaseFirestore.DocumentData): Record<string, unknown> {
    return Object.fromEntries(
        Object.entries(data).filter(([, v]) => !(v instanceof Timestamp))
    );
}

/**
 * The Ter Hürne import creates new products as drafts, and the founder hides archived ones.
 * Public pages, sitemap and cards show only a missing status or 'published'. A missing status
 * counts as published, so all older products stay visible. The admin panel reads through
 * lib/firebase/db.ts, so it still lists drafts and archived products.
 * Founder preview: SHOW_DRAFTS=1 in .env.local also shows drafts, never in a production build.
 */
function isPublic(data: FirebaseFirestore.DocumentData): boolean {
    if (isRetiredProduct(data)) return false;
    return isPublicStatus(data.metadata?.status, process.env);
}

async function readAllProducts(): Promise<Product[]> {
    const snap = await adminDb.collection(COLLECTION).get();
    return snap.docs
        .filter((d) => isPublic(d.data()))
        .map((d) => ({ ...serialize(d.data()), slug: d.id })) as Product[];
}

/**
 * `next build` renders 1200+ pages, and most of them need the whole product list. Without sharing, one build costs
 * more than half a million Firestore reads (free: 50,000 a day). So each build worker reads the list once and keeps it.
 * Only during the build: a running server must see fresh data after an admin save (revalidatePath).
 */
const isBuild = process.env.NEXT_PHASE === 'phase-production-build';
let buildProducts: Promise<Product[]> | null = null;

function readBuildProducts(): Promise<Product[]> {
    buildProducts ??= readAllProducts().catch((error) => {
        buildProducts = null; // Next.js retries a failed page; the retry must read again.
        throw error;
    });
    return buildProducts;
}

/** Fetch a single product by its slug (direct document ID lookup). */
export async function getProductBySlug(slug: string): Promise<Product | null> {
    if (isBuild) return (await readBuildProducts()).find((p) => p.slug === slug) ?? null;
    const snap = await adminDb.collection(COLLECTION).doc(slug).get();
    if (!snap.exists || !isPublic(snap.data()!)) return null;
    return { ...serialize(snap.data()!), slug: snap.id } as Product;
}

/**
 * Fetch all products — used in generateStaticParams to enumerate every page.
 * Filtering in JS avoids requiring composite Firestore indexes at build time.
 */
// React `cache` dedupes within one render, so sections that each need products
// (counts, card images, sitemap) share a single Firestore read.
export const getAllProducts = cache(async (): Promise<Product[]> => {
    // A copy of the list, so a page that sorts it cannot change the order for the next page.
    return isBuild ? [...(await readBuildProducts())] : readAllProducts();
});

/**
 * Fetch products for a specific collection + pattern combo.
 * Used in pattern-level pages (e.g. /oak/plank) and their generateStaticParams.
 * Requires a composite Firestore index on (collection ASC, pattern ASC).
 * Firestore will include a link to create the index in the error message on first run.
 */
export async function getProductsByCollectionAndPattern(
    collection: string,
    pattern: string
): Promise<Product[]> {
    // /parquet also reads the old 'oak' docs (DIG) until they are moved. DIG first, as the page showed them before.
    const sources: readonly string[] =
        collection === 'parquet' ? PARQUET_SOURCE_COLLECTIONS : [collection];
    if (isBuild) {
        const all = await readBuildProducts();
        return sources.flatMap((s) => all.filter((p) => p.collection === s && p.pattern === pattern));
    }
    const results: Product[] = [];
    for (const source of sources) {
        const snap = await adminDb
            .collection(COLLECTION)
            .where('collection', '==', source)
            .where('pattern', '==', pattern)
            .get();
        results.push(
            ...(snap.docs
                .filter((d) => isPublic(d.data()))
                .map((d) => ({ ...serialize(d.data()), slug: d.id })) as Product[])
        );
    }
    return results;
}

// Some callers use the Storage folder name 'hy-wood'; Firestore stores 'hybrid-wood'.
const COLLECTION_ALIASES: Record<string, string> = { 'hy-wood': 'hybrid-wood' };

/**
 * Fetch all products in a collection. Filters the cached full read in JS,
 * so it needs no extra query and no composite index.
 */
export async function getProductsByCollection(collection: string): Promise<Product[]> {
    const name = COLLECTION_ALIASES[collection] ?? collection;
    const names: readonly string[] = name === 'parquet' ? PARQUET_SOURCE_COLLECTIONS : [name];
    const all = await getAllProducts();
    return names.flatMap((n) => all.filter((p) => p.collection === n));
}

/**
 * Products that share a designFamily (e.g. one design in LVT and in SPC). Public only, like every read here.
 * Filters the cached full read, so it costs no extra query.
 */
export async function getProductsByDesignFamily(designFamily: string): Promise<Product[]> {
    const all = await getAllProducts();
    return all.filter((p) => p.designFamily === designFamily);
}

/** Find one product by SKU inside a collection (used for card images). */
export async function getProductBySku(collection: string, sku: string): Promise<Product | null> {
    const products = await getProductsByCollection(collection);
    return products.find((p) => p.sku === sku) ?? null;
}
