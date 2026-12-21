import { FIREBASE_STORAGE_BUCKET } from '@/lib/firebase';
import { toStorageCollection } from '@/lib/utils/storageCollection';

/**
 * Generates Firebase Storage URL from a raw Storage path.
 * Use this for blog hero images or any path stored directly in Firestore.
 */
export function getFirebaseStorageUrl(path: string): string {
    const encodedPath = encodeURIComponent(path);
    return `https://firebasestorage.googleapis.com/v0/b/${FIREBASE_STORAGE_BUCKET}/o/${encodedPath}?alt=media`;
}

// Kept re-exported so existing imports keep working. The pure code lives in storageCollection.ts.
export { toStorageCollection } from '@/lib/utils/storageCollection';

/**
 * Generates Firebase Storage URLs for product images
 * @param collection - Product collection name
 * @param pattern - Product pattern name
 * @param sku - Product SKU
 * @param imageName - Image filename
 * @returns Object with full and thumbnail URLs
 */
/** Bump when product images are re-uploaded under the same names (2 = full-size Ter Hürne originals, 2026-12-21). */
const IMAGE_VERSION = 2;

export function getStorageUrl(
    collection: string,
    pattern: string,
    sku: string,
    imageName: string
): { full: string; thumbnail: string } {
    const storagePath = toStorageCollection(collection);

    const fullPath = `products/${storagePath}/${pattern}/${sku}/full/${imageName}`;
    const thumbnailPath = `products/${storagePath}/${pattern}/${sku}/thumbnail/${imageName}`;

    const encodedFullPath = encodeURIComponent(fullPath);
    const encodedThumbnailPath = encodeURIComponent(thumbnailPath);

    return {
        // v= changes the URL when files are replaced in place, so Next.js and browsers drop their 1-year cached copies.
        full: `https://firebasestorage.googleapis.com/v0/b/${FIREBASE_STORAGE_BUCKET}/o/${encodedFullPath}?alt=media&v=${IMAGE_VERSION}`,
        thumbnail: `https://firebasestorage.googleapis.com/v0/b/${FIREBASE_STORAGE_BUCKET}/o/${encodedThumbnailPath}?alt=media`,
    };
}

/**
 * Link previews (Facebook, Viber, WhatsApp) and Google read og:image as-is. Storage originals can be 2 MB,
 * so send them through the Next.js optimizer at 1200 px (the usual preview size) instead.
 */
export function shareImageUrl(storageUrl: string): string {
    const base = process.env.NEXT_PUBLIC_BASE_URL || 'https://ecovibefloors.com';
    return `${base}/_next/image?url=${encodeURIComponent(storageUrl)}&w=1200&q=80`;
}
