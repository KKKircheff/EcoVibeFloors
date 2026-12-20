import { FIREBASE_STORAGE_BUCKET } from '@/lib/firebase';

/**
 * Generates Firebase Storage URL from a raw Storage path.
 * Use this for blog hero images or any path stored directly in Firestore.
 */
export function getFirebaseStorageUrl(path: string): string {
    const encodedPath = encodeURIComponent(path);
    return `https://firebasestorage.googleapis.com/v0/b/${FIREBASE_STORAGE_BUCKET}/o/${encodedPath}?alt=media`;
}

// Firestore stores 'hybrid-wood' but the Storage folder is 'hy-wood'. New collections map 1:1.
// Pure on purpose: admin client components share it, so upload paths match the public site.
const STORAGE_COLLECTION_MAP: Record<string, string> = {
    'hybrid-wood': 'hy-wood',
};

export function toStorageCollection(collection: string): string {
    return STORAGE_COLLECTION_MAP[collection] ?? collection;
}

/**
 * Generates Firebase Storage URLs for product images
 * @param collection - Product collection name
 * @param pattern - Product pattern name
 * @param sku - Product SKU
 * @param imageName - Image filename
 * @returns Object with full and thumbnail URLs
 */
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
        full: `https://firebasestorage.googleapis.com/v0/b/${FIREBASE_STORAGE_BUCKET}/o/${encodedFullPath}?alt=media`,
        thumbnail: `https://firebasestorage.googleapis.com/v0/b/${FIREBASE_STORAGE_BUCKET}/o/${encodedThumbnailPath}?alt=media`,
    };
}
