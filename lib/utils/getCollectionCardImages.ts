/**
 * Utility to get collection card images from product data
 * Fetches product images by SKU for collection cards
 */

import { CollectionType } from '@/types/products';
import { getProductBySku, getProductsByCollection } from '@/lib/firebase/admin-products';
import type { CollectionMetadata } from '@/utils/products/getCollections';
import { getStorageUrl } from './getStorageUrl';

interface CollectionCardImages {
    mainImage: string;
    hoverImage: string;
}

interface ImageConfig {
    sku: string;
    imageIndex?: number;
    full?: boolean;
}

/**
 * Gets a single image URL from product data
 */
async function getImageUrl(
    collection: CollectionType,
    config: ImageConfig
): Promise<string> {
    const product = await getProductBySku(collection, config.sku);

    if (!product) {
        throw new Error(`Product with SKU ${config.sku} not found in collection: ${collection}`);
    }

    const imageIndex = config.imageIndex ?? 0;
    const imageName = product.images[imageIndex];

    if (!imageName) {
        throw new Error(
            `Image index ${imageIndex} out of bounds. Product ${product.sku} has ${product.images.length} images`
        );
    }

    // A DIG doc under /parquet may still be stored as 'oak' (images too) until the move script has run.
    const imageUrls = getStorageUrl(
        collection === 'parquet' ? product.collection : collection,
        product.pattern,
        product.sku,
        imageName
    );

    return config.full ? imageUrls.full : imageUrls.thumbnail;
}

/**
 * Gets collection card images from product data
 * @param collection - Product collection (e.g., 'hybrid-wood')
 * @param mainConfig - Configuration for main image (sku, imageIndex, full)
 * @param hoverConfig - Configuration for hover image (sku, imageIndex, full)
 * @returns Object with mainImage and hoverImage Firebase Storage URLs
 */
export async function getCollectionCardImages(
    collection: CollectionType,
    mainConfig: ImageConfig,
    hoverConfig: ImageConfig
): Promise<CollectionCardImages> {
    const [mainImage, hoverImage] = await Promise.all([
        getImageUrl(collection, mainConfig),
        getImageUrl(collection, hoverConfig),
    ]);
    return { mainImage, hoverImage };
}

/**
 * Card images for one category card. Order: fixed SKU config, else the first public product with 2+ images,
 * else the static fallback photo. Never throws: a card must not break the home page or /collections.
 */
export async function getCategoryCardImages(meta: CollectionMetadata): Promise<CollectionCardImages | null> {
    try {
        if (meta.cardImages) {
            return await getCollectionCardImages(meta.id, meta.cardImages.main, meta.cardImages.hover);
        }
        const products = await getProductsByCollection(meta.id);
        const product = products.find((p) => p.images?.length >= 2);
        if (product) {
            const urls = (name: string) => getStorageUrl(product.collection, product.pattern, product.sku, name);
            return { mainImage: urls(product.images[0]).full, hoverImage: urls(product.images[1]).full };
        }
    } catch (error) {
        console.error(`Card images failed for ${meta.id}, using fallback:`, error);
    }
    return meta.fallbackImage ? { mainImage: meta.fallbackImage, hoverImage: meta.fallbackImage } : null;
}
