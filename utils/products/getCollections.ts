/**
 * Collection metadata utilities
 */

import {CollectionType, ProductPattern} from '@/types/products';

export interface CollectionCardImageConfig {
    main: {
        sku: string; // Product SKU for main image
        imageIndex?: number; // Index of image (default: 0)
        full?: boolean; // Whether to use full or thumbnail (default: false)
    };
    hover: {
        sku: string; // Product SKU for hover image
        imageIndex?: number; // Index of image (default: 0)
        full?: boolean; // Whether to use full or thumbnail (default: false)
    };
}

export interface CollectionMetadata {
    id: CollectionType;
    slug: string;
    nameKey: string; // Translation key for collection name
    descriptionKey: string; // Translation key for description
    patterns: ProductPattern[]; // Available patterns for this collection
    heroImage?: string; // Optional hero image path (deprecated - use cardImages instead)
    cardImages?: CollectionCardImageConfig; // Images for collection card
    fallbackImage?: string; // Static photo when the category has no public product image yet
}

export function getAllCollections(): CollectionMetadata[] {
    return [
        {
            id: 'parquet',
            slug: 'parquet',
            nameKey: 'navigation.Parquet',
            descriptionKey: 'collections.naturalOak.description',
            patterns: ['plank', 'herringbone', 'chevron'],
            cardImages: {
                main: {
                    sku: 'DIG-A0000197',
                    imageIndex: 0,
                    full: true,
                },
                hover: {
                    sku: 'DIG-A0000197',
                    imageIndex: 2,
                    full: true,
                },
            },
        },
        {
            id: 'hybrid-wood',
            slug: 'hybrid-wood',
            nameKey: 'navigation.Hybrid_Wood',
            descriptionKey: 'collections.hybridWood.description',
            patterns: [
                'classic-evo',
                'noblessse-evo',
                'herringbone-evo',
                'classic-olio',
                'noblessse-olio',
                'herringbone-olio',
            ],
            cardImages: {
                main: {
                    sku: '1101280228',
                    imageIndex: 3,
                    full: true,
                },
                hover: {
                    sku: '1101280228',
                    imageIndex: 0,
                    full: true,
                },
            },
        },
        // Ter Hürne categories: no fixed card SKU, the card takes the first public product with 2+ images.
        // Until a product is published (all are drafts in production) the card shows a static fallback photo.
        {
            id: 'spc',
            slug: 'spc',
            nameKey: 'navigation.SPC',
            descriptionKey: 'catalogue.spc.intro',
            patterns: ['plank', 'tile', 'herringbone', 'chevron'],
            fallbackImage: '/images/home-page/vn-large.jpg',
        },
        {
            id: 'lvt',
            slug: 'lvt',
            nameKey: 'navigation.LVT',
            descriptionKey: 'catalogue.lvt.intro',
            patterns: ['plank', 'tile', 'herringbone', 'chevron'],
            fallbackImage: '/images/home-page/vn-large.jpg',
        },
        {
            id: 'dureco',
            slug: 'dureco',
            nameKey: 'navigation.Dureco',
            descriptionKey: 'catalogue.dureco.intro',
            patterns: ['plank', 'tile'],
            fallbackImage: '/images/home-page/vn-large.jpg',
        },
        {
            id: 'wall-panels',
            slug: 'wall-panels',
            nameKey: 'navigation.Wall_Panels',
            descriptionKey: 'catalogue.wall-panels.intro',
            patterns: ['panel', 'accessory'],
            fallbackImage: '/images/home-page/no-large.jpg',
        },
        {
            id: 'room-divider',
            slug: 'room-divider',
            nameKey: 'navigation.Divisio',
            descriptionKey: 'catalogue.room-divider.intro',
            patterns: ['slat', 'accessory'],
            fallbackImage: '/images/home-page/no-large.jpg',
        },
        // Future collections to be added:
        // {
        //     id: 'custom-oak',
        //     slug: 'custom-oak',
        //     nameKey: 'collections.names.customOak',
        //     descriptionKey: 'collections.customOak.description',
        //     patterns: ['plank'],
        // },
    ];
}

export function getCollectionMetadata(collectionId: CollectionType): CollectionMetadata | null {
    return getAllCollections().find((col) => col.id === collectionId) || null;
}

export function getCollectionPatterns(collectionId: CollectionType): ProductPattern[] {
    const metadata = getCollectionMetadata(collectionId);
    return metadata?.patterns || [];
}
