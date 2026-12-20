/**
 * Product Type Definitions for Eco Vibe Floors
 * Next.js 15 + next-intl multi-language support
 *
 * Updated: Simplified image structure (flat array)
 */

import {Locale} from '@/i18n/routing';

// ============================================================================
// Image Types
// ============================================================================

/**
 * Image alt text for accessibility (i18n)
 */
export interface ImageAltText {
    en: string;
    bg: string;
}

/**
 * Product images - Simple flat array of filenames
 * Images are stored in Firebase Storage at:
 * products/{collection}/{pattern}/{sku}/{size}/{filename}
 *
 * Sizes: 'thumbnail' | 'full'
 */
export type ProductImages = string[];

/**
 * Product dimensions in millimeters (stored as numeric strings without units)
 * Units are appended via translation keys (products.units.mm)
 * Example: { length: "1900", width: "260", thickness: "14" }
 */
export interface Dimensions {
    length?: string; // In mm, without unit (e.g., "1900")
    width?: string; // In mm, without unit (e.g., "260")
    thickness?: string; // In mm, without unit (e.g., "14")
}

/**
 * Appearance specifications using standardized codes
 * Codes are translated via products.specValues.appearance.{field}.{code}
 */
export interface Appearance {
    colorCode?: string; // e.g., "natural-oak", "brown"
    gradeCode?: string; // e.g., "select", "rustic"
    finishCode?: string; // e.g., "unfinished", "lacquered"
    structureCode?: string; // e.g., "lightly-brushed", "textured"
    materialCode?: string; // e.g., "vinyl", "rigid-mineral-vinyl"
    surfaceColourName?: string; // Ter Hürne specific - surface color name
    surface?: string; // Ter Hürne specific - surface type/treatment
}

/**
 * Installation specifications using standardized codes
 * Technical identifiers (vGroove, clickSystem) remain as-is
 */
export interface Installation {
    methodCode?: string; // e.g., "glue-down", "click"
    vGroove?: string; // Technical spec (e.g., "4-MV", "2-sides")
    clickSystem?: string; // Technical spec (e.g., "Fastclick", "UniZip")
    coveragePerPack?: string; // Numeric value with unit
}

/**
 * Performance specifications
 * Boolean/simple values use codes, numeric values stay as-is
 */
export interface Performance {
    underfloorHeatingCode?: string; // e.g., "suitable", "not-suitable"
    waterResistanceCode?: string; // e.g., "excellent", "good"
    thermalResistance?: string; // Numeric value (e.g., "0.07m² K/W")
}

/**
 * Certification specifications
 * Warranty text stays as localized, country uses code
 * Warranty supports both simple string format and structured object format (residential/commercial)
 */
export interface Certifications {
    qualityMark?: string; // Certification names (e.g., "Blue Angel")
    warranty?:
        | string
        | {
              // Localized text (stays in i18n) OR structured warranty
              residential: string;
              commercial: string;
          };
    countryCode?: string; // e.g., "netherlands", "germany"
    emissions?: string | readonly string[]; // Emissions standard (e.g., "E1" or ["E1", "CARB 2"])
    environmental?: string | readonly string[]; // Environmental certification (e.g., "Blue Angel" or ["Blue Angel", "FSC", "PEFC"])
    safety?: string | readonly string[]; // Safety certification (e.g., "FloorScore" or ["Bf-s1", "DS"])
    [key: string]: string | readonly string[] | {residential: string; commercial: string} | undefined; // Allow additional certification fields
}

export interface Specifications {
    dimensions?: Dimensions;
    appearance?: Appearance;
    installation?: Installation;
    performance?: Performance;
    certifications?: Certifications;
    general?: Record<string, string>;
    [key: string]: any; // Allow additional specification fields with any structure
}

export interface SEOMetadata {
    title: string;
    description: string;
    keywords: string[] | string;
}

export interface LocalizedContent {
    name: string;
    variant?: string; // Ter Hürne: e.g. "Wide plank"; empty string when none
    description?: string;
    finishingNote?: string | null; // Note about finishing options for unfinished products
    features?: string[];
    seo: SEOMetadata;
    specifications?: Specifications; // DEPRECATED: Move to product.specifications (root level). Only warranty text stays here.
}

export interface I18nContent {
    bg: LocalizedContent; // Bulgarian - Primary
    en: LocalizedContent; // English - Secondary
}

export interface ProductMetadata {
    totalImages: number;
    imageSizes: ('thumbnail' | 'full')[];
    createdAt: string;
    updatedAt?: string;
    lastUpdated?: string;
    status?: 'draft' | 'published' | 'archived';
    dataSource?: string;
    imagePathPattern?: string;
}

export interface Product {
    sku: string;
    slug: string;
    collection: string; // Product collection/line (e.g., "hybrid-wood", "oak")
    pattern: ProductPattern; // Flooring pattern/style
    installationSystem: 'click' | 'glue' | 'glue-down' | 'mounted';
    price: number;
    gtin?: string | number;

    // Catalogue fields (Ter Hürne range). All optional so existing products stay valid.
    brand?: ProductBrand;
    productLine?: string; // e.g. "soya-1", "silentdesign", "livingwall"
    series?: string; // e.g. "pro", "comfort", "solid"
    designFamily?: string; // Links LVT and SPC versions of the same design, e.g. "stone-tunis"
    origin?: ProductOrigin;
    priceUnit?: PriceUnit; // Missing means 'm2'
    stock?: ProductStock; // Scraped later; display decided later
    productieId?: string; // DIG Productie number (e.g., "A0000449")
    categories?: string; // CSV categories field

    images: ProductImages;
    imageAlt: ImageAltText;

    displayImages?: number[];

    i18n: I18nContent;

    metadata?: ProductMetadata;

    // Product specifications (language-agnostic, at root level)
    specifications?: Specifications;

    // Oak-specific fields
    isFinished?: boolean;
    finishType?: 'unfinished' | 'oiled' | 'lacquered' | 'stained';
    finishingOptions?: {
        available: boolean;
        options: string[];
        colorTreatments?: string[];
    };

    // New structured oak fields (from DIG prijslijst)
    constructionType?: 'engineered' | 'solid';
    woodSpecies?: 'oak' | 'bamboo' | 'walnut' | 'pine';
    mountingType?: 'plank' | 'herringbone' | 'chevron';
    manufacturerProductId?: string; // C-code or descriptive name
    woodGrade?: 'select' | 'rustic' | 'light-rustic' | 'natural';
    surfaceTreatment?: string | null; // e.g., "deep-brushed", "wire-brushed"

    // Physical dimensions (extracted from manufacturer)
    dimensions?: {
        length?: number; // mm
        width?: number; // mm
        thickness?: number; // mm
    };
    topLayer?: number; // Top layer thickness in mm (for engineered)

    // Source tracking
    sourceUrl?: string; // Original DIG webshop URL
}

/** One word of the info row under the product name. 'name' = a label from collections.names, else a filter key. */
export type InfoPart = { key: string; code: string };

/**
 * The fields a product card reads. A full Product is assignable to it, so pages can pass either.
 * Why it exists: filtered grids ship the list to the browser, and descriptions/SEO/raw specs
 * would make that payload several times bigger for no reason.
 */
export type CardProduct = Pick<
    Product,
    | 'sku'
    | 'slug'
    | 'collection'
    | 'pattern'
    | 'images'
    | 'displayImages'
    | 'imageAlt'
    | 'price'
    | 'priceUnit'
    | 'constructionType'
    | 'origin'
    | 'productLine'
    | 'series'
> & {
    i18n: Record<'bg' | 'en', { name: string }>;
    /** Pre-computed in toCardProduct: the raw specs it comes from are not shipped to the browser. */
    infoRow: InfoPart[][];
    specifications?: {
        appearance?: Pick<Appearance, 'gradeCode'>;
        dimensions?: Dimensions;
        certifications?: Pick<Certifications, 'countryCode'>;
    };
};

export interface ProductCollection {
    metadata: {
        generatedAt: string;
        totalProducts: number;
        collection?: string;
        description: string;
        version?: string;
        lastSorted?: string;
        lastRefined?: string;
        lastUpdated?: string;
        refinementNote?: string;
        dataSource?: string;
        imagePathPattern?: string;
        // Vinyl-specific metadata fields
        vinylType?: string;
        installationSystem?: 'click' | 'glue' | 'glue-down' | 'mounted';
    };
    products: Product[]; // Array format for optimal performance
}

export interface PatternTranslation {
    name: string;
    description?: string;
}

export interface Patterns {
    fishbone: PatternTranslation;
    plank: PatternTranslation;
}

export interface CollectionInfo {
    id: string;
    name: string;
    description?: string;
}

// ============================================================================
// Firebase Types
// ============================================================================
// Note: Products stored in Firestore use the same Product interface above
// with image URLs resolved. Structure: /products/{collection}/{pattern}/{sku}

// ============================================================================
// Utility Types
// ============================================================================

// 'glue-down-vinyl' / 'click-vinyl' are retired (Floer) but stay in the type: the seed files in collections/ and
// archived docs still use them. No route or card shows them any more.
export type CollectionType =
    | 'hybrid-wood'
    | 'glue-down-vinyl'
    | 'click-vinyl'
    | 'oak'
    | 'hy-wood'
    | 'parquet'
    | 'spc'
    | 'lvt'
    | 'dureco'
    | 'wall-panels'
    | 'room-divider';

export type ProductBrand = 'ter-hurne' | 'dig' | 'hywood' | 'floer';
export type ProductOrigin = 'nl' | 'de';
export type PriceUnit = 'm2' | 'piece' | 'pack';
export interface ProductStock {
    status: string;
    units?: number;
    checkedAt: string;
}

/** Products without a price unit are sold per m² (all products before the Ter Hürne range). */
export function getPriceUnit(product: Pick<Product, 'priceUnit'>): PriceUnit {
    return product.priceUnit ?? 'm2';
}

export type ProductPattern =
    // Ter Hürne range patterns
    | 'tile'
    | 'panel'
    | 'slat'
    | 'accessory'
    // Hybrid Wood patterns (hy-wood collection)
    | 'classic-evo'
    | 'noblessse-evo'
    | 'herringbone-evo'
    | 'classic-olio'
    | 'noblessse-olio'
    | 'herringbone-olio'
    // Hybrid Wood patterns (legacy - removed)
    | 'fishbone'
    | 'plank'
    // Oak patterns
    | 'herringbone'
    | 'chevron'
    // Glue-down vinyl patterns
    | 'dorpen'
    | 'hongaarse-punt'
    | 'landhuis'
    // Click vinyl patterns
    | 'walvisgraat-click'
    | 'natuur-click'
    | 'landhuis-click'
    | 'tegel-click'
    | 'visgraat-click';

export type ImageSize = 'thumbnail' | 'full';

// ============================================================================
// Type Guards & Validators
// ============================================================================

export function isValidLocale(locale: string): locale is Locale {
    return locale === 'bg' || locale === 'en';
}

// Route guard for the old public pattern pages (oak, hybrid-wood, vinyl). The list is deliberately NOT widened with
// tile/panel/slat: it would turn URLs like /oak/tile from 404 into empty pages.
// The Ter Hürne categories (spc, lvt, dureco, wall-panels, room-divider) validate per collection
// with isCataloguePattern() in lib/products/catalogue.ts.
export function isValidPattern(pattern: string): pattern is ProductPattern {
    return [
        // Hy-Wood patterns
        'classic-evo',
        'noblessse-evo',
        'herringbone-evo',
        'classic-olio',
        'noblessse-olio',
        'herringbone-olio',
        // Legacy hybrid-wood patterns
        'fishbone',
        'plank',
        // Oak patterns
        'herringbone',
        'chevron',
    ].includes(pattern);
}

export function isValidCollection(collection: string): collection is CollectionType {
    return [
        'hybrid-wood',
        'glue-down-vinyl',
        'click-vinyl',
        'oak',
        'parquet',
        'spc',
        'lvt',
        'dureco',
        'wall-panels',
        'room-divider',
    ].includes(collection);
}

export function isValidImageSize(size: string): size is ImageSize {
    return size === 'thumbnail' || size === 'full';
}

// ============================================================================
// Image Helper Functions
// ============================================================================

/**
 * Build Firebase Storage URL for product image
 * @param product - Product object
 * @param size - Image size ('thumbnail' | 'full')
 * @param filename - Image filename
 * @param baseUrl - Firebase Storage base URL (from env)
 * @returns Complete Firebase Storage URL
 */
export function buildImageUrl(product: Product, size: ImageSize, filename: string, baseUrl: string): string {
    return `${baseUrl}/products/${product.collection}/${product.pattern}/${product.sku}/${size}/${filename}`;
}

/**
 * Build Firebase Storage URL for product image by index
 * @param product - Product object
 * @param size - Image size ('thumbnail' | 'full')
 * @param index - Image index (0-based)
 * @param baseUrl - Firebase Storage base URL (from env)
 * @returns Complete Firebase Storage URL or null if index out of bounds
 */
export function buildImageUrlByIndex(product: Product, size: ImageSize, index: number, baseUrl: string): string | null {
    if (index < 0 || index >= product.images.length) {
        return null;
    }
    return buildImageUrl(product, size, product.images[index], baseUrl);
}

/**
 * Get thumbnail URLs for collection page (first 2 images)
 * @param product - Product object
 * @param baseUrl - Firebase Storage base URL (from env)
 * @returns Object with main and hover thumbnail URLs
 */
export function getCollectionThumbnails(
    product: Product,
    baseUrl: string
): {main: string | null; hover: string | null} {
    return {
        main: buildImageUrlByIndex(product, 'thumbnail', 0, baseUrl),
        hover: buildImageUrlByIndex(product, 'thumbnail', 1, baseUrl),
    };
}

/**
 * Get all image URLs for product gallery
 * @param product - Product object
 * @param size - Image size ('thumbnail' | 'full')
 * @param baseUrl - Firebase Storage base URL (from env)
 * @returns Array of image URLs
 */
export function getAllImageUrls(product: Product, size: ImageSize, baseUrl: string): string[] {
    return product.images.map((filename) => buildImageUrl(product, size, filename, baseUrl));
}
