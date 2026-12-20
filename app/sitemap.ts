import type {MetadataRoute} from 'next';
import {execSync} from 'child_process';
import {getAllProducts} from '@/lib/firebase/admin-products';
import {getAllTreatments} from '@/utils/treatments';
import {getAllBlogPosts} from '@/lib/firebase/blog';
import {getAllAuthorSlugs} from '@/lib/authors/authors';
import {routing} from '@/i18n/routing';
import {CATALOGUE_COLLECTIONS, isParquetPattern, isParquetSource, toRouteCollection} from '@/lib/products/catalogue';

/**
 * Dynamic sitemap generator for EcoVibeFloors
 * Follows Google 2025/2026 best practices:
 * - Excludes priority and changefreq (Google ignores these)
 * - Uses accurate lastmod dates based on Git commit history
 * - Generated at build time and included in Firebase deployment
 */

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://ecovibefloors.com';

// Get last modified date from Git for sitemap.ts or fallback to recent commit
function getLastModifiedDate(): Date {
    try {
        // Get the last commit date for the sitemap file
        const gitDate = execSync('git log -1 --format=%cI app/sitemap.ts', {encoding: 'utf-8'}).toString().trim();
        return gitDate ? new Date(gitDate) : new Date();
    } catch {
        // Fallback to current date if Git is not available
        return new Date();
    }
}

// Get product collection last modified dates from their source files
function getCollectionLastModified(collection: string): Date {
    // Map collection route names to their source filenames in collections/
    const fileMap: Record<string, string> = {
        'hybrid-wood': 'hy-wood',
        'parquet': 'oak',
        'click-vinyl': 'click-vinyl',
        'glue-down-vinyl': 'glue-down-vinyl',
        'dig-oak-treatments': 'dig-oak-treatments',
    };
    const filename = fileMap[collection] ?? collection;
    // Try .ts first (current format), fall back to .json
    const candidates = [`collections/${filename}.ts`, `collections/${filename}.json`];
    for (const candidate of candidates) {
        try {
            const gitDate = execSync(`git log -1 --format=%cI -- ${candidate}`, {
                encoding: 'utf-8',
            }).toString().trim();
            if (gitDate) return new Date(gitDate);
        } catch {
            // continue to next candidate
        }
    }
    return new Date();
}

const sitemapLastMod = getLastModifiedDate();

// Build a locale-prefixed URL. Root path emits /bg and /en with no trailing slash
// so home URLs are consistent with the rest of the sitemap.
function buildUrl(locale: string, path: string): string {
    return path === '/' ? `${baseUrl}/${locale}` : `${baseUrl}/${locale}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const locales = routing.locales;
    const staticRoutes = [
        {path: '/'},
        {path: '/collections'},
        {path: '/parquet'},
        {path: '/hybrid-wood'},
        {path: '/click-vinyl'},
        {path: '/glue-down-vinyl'},
        {path: '/contact'},
        {path: '/blog'},
        {path: '/hybrid-wood/what-is-hybrid-wood'},
        {path: '/click-vinyl/what-is-click-vinyl'},
        {path: '/glue-down-vinyl/what-is-glue-down-vinyl'},
        {path: '/parquet/what-is-oak-flooring'},
        {path: '/parquet/treatments'},
        {path: '/terms-of-service'},
        {path: '/privacy-policy'},
        {path: '/gdpr'},
        {path: '/accessibility'},
    ];

    const sitemapEntries: MetadataRoute.Sitemap = [];

    // Generate static route entries with locale support
    staticRoutes.forEach((route) => {
        locales.forEach((locale) => {
            sitemapEntries.push({
                url: buildUrl(locale, route.path),
                lastModified: sitemapLastMod,
                alternates: {
                    languages: {
                        ...Object.fromEntries(locales.map((l) => [l, buildUrl(l, route.path)])),
                        'x-default': buildUrl('bg', route.path),
                    },
                },
            });
        });
    });

    // Generate dynamic product page entries
    // Note: Products are organized by collection-specific routes, not under /collections/
    // Each collection has its own route structure (e.g., /hybrid-wood/[pattern]/[slug])
    try {
        const allProducts = await getAllProducts();

        // Category pages of the Ter Hürne range. Only categories with a public product, so draft-only
        // categories stay out of the sitemap.
        const publicCategories = new Set(allProducts.map((p) => p.collection));
        CATALOGUE_COLLECTIONS.filter((c) => publicCategories.has(c)).forEach((collection) => {
            locales.forEach((locale) => {
                sitemapEntries.push({
                    url: buildUrl(locale, `/${collection}`),
                    lastModified: sitemapLastMod,
                    alternates: {
                        languages: {
                            ...Object.fromEntries(locales.map((l) => [l, buildUrl(l, `/${collection}`)])),
                            'x-default': buildUrl('bg', `/${collection}`),
                        },
                    },
                });
            });
        });

        const collectionLastModCache = new Map<string, Date>();

        allProducts.forEach((product) => {
            // The parquet route is closed to its 3 patterns, so a stray pattern never reaches the sitemap.
            if (isParquetSource(product.collection) && !isParquetPattern(product.pattern)) return;
            // Use collection-specific routes instead of /collections/
            // Note: Oak collection uses [sku] parameter name but slug values
            // Old 'oak' docs (DIG) live under /parquet until the move script has run.
            const routeCollection = toRouteCollection(product.collection);
            const productPath = `/${routeCollection}/${product.pattern}/${product.slug}`;
            const patternPath = `/${routeCollection}/${product.pattern}`;

            // Get or cache the collection's last modified date
            if (!collectionLastModCache.has(product.collection)) {
                collectionLastModCache.set(product.collection, getCollectionLastModified(product.collection));
            }
            const productLastMod = collectionLastModCache.get(product.collection)!;

            locales.forEach((locale) => {
                // Individual product page
                sitemapEntries.push({
                    url: `${baseUrl}/${locale}${productPath}`,
                    lastModified: productLastMod,
                    alternates: {
                        languages: {
                            ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}${productPath}`])),
                            'x-default': `${baseUrl}/bg${productPath}`,
                        },
                    },
                });
            });

            // Add pattern pages (deduplicated by Set)
            locales.forEach((locale) => {
                const patternUrl = `${baseUrl}/${locale}${patternPath}`;
                const exists = sitemapEntries.some((entry) => entry.url === patternUrl);

                if (!exists) {
                    sitemapEntries.push({
                        url: patternUrl,
                        lastModified: productLastMod,
                        alternates: {
                            languages: {
                                ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}${patternPath}`])),
                                'x-default': `${baseUrl}/bg${patternPath}`,
                            },
                        },
                    });
                }
            });
        });
    } catch (error) {
        console.error('Error generating dynamic sitemap entries:', error);
    }

    // Generate treatment detail page entries
    try {
        const treatments = getAllTreatments();
        const treatmentsLastMod = getCollectionLastModified('dig-oak-treatments');

        treatments.forEach((treatment) => {
            const treatmentPath = `/parquet/treatments/${treatment.slug}`;

            locales.forEach((locale) => {
                sitemapEntries.push({
                    url: `${baseUrl}/${locale}${treatmentPath}`,
                    lastModified: treatmentsLastMod,
                    alternates: {
                        languages: {
                            ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}${treatmentPath}`])),
                            'x-default': `${baseUrl}/bg${treatmentPath}`,
                        },
                    },
                });
            });
        });
    } catch (error) {
        console.error('Error generating treatment sitemap entries:', error);
    }

    // Generate blog post entries. Each post may be published in bg, en, or both
    // (translations.{locale}.status === 'published'). Alternates only list locales
    // where that post is actually published, so we never point Google at a draft.
    try {
        const allPosts = await getAllBlogPosts();

        allPosts.forEach((post) => {
            const publishedLocales = locales.filter(
                (l) => post.translations[l as 'bg' | 'en']?.status === 'published',
            );
            if (publishedLocales.length === 0) return;

            const lastMod = post.dateModified
                ? new Date(post.dateModified as unknown as string)
                : post.datePublished
                  ? new Date(post.datePublished as unknown as string)
                  : new Date();

            const blogPath = `/blog/${post.slug}`;
            const languages = Object.fromEntries(
                publishedLocales.map((l) => [l, `${baseUrl}/${l}${blogPath}`]),
            );
            const xDefault = publishedLocales.includes('bg')
                ? `${baseUrl}/bg${blogPath}`
                : `${baseUrl}/en${blogPath}`;

            publishedLocales.forEach((locale) => {
                sitemapEntries.push({
                    url: `${baseUrl}/${locale}${blogPath}`,
                    lastModified: lastMod,
                    alternates: {
                        languages: {...languages, 'x-default': xDefault},
                    },
                });
            });
        });
    } catch (error) {
        console.error('Error generating blog sitemap entries:', error);
    }

    // Author bio pages — one per author slug, localized
    getAllAuthorSlugs().forEach((slug) => {
        const authorPath = `/author/${slug}`;
        locales.forEach((locale) => {
            sitemapEntries.push({
                url: buildUrl(locale, authorPath),
                lastModified: sitemapLastMod,
                alternates: {
                    languages: {
                        ...Object.fromEntries(locales.map((l) => [l, buildUrl(l, authorPath)])),
                        'x-default': buildUrl('bg', authorPath),
                    },
                },
            });
        });
    });

    return sitemapEntries;
}
