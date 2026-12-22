/**
 * Pages the chat should know, scraped from the public live site with Jina.
 * Each page has a unique `key` (part of the stable doc id). Only routes that exist in `app/` are allowed:
 * `assertRoutesExist()` checks it, so a renamed or removed page fails the run instead of embedding a 404.
 */

import * as fs from 'fs';
import * as path from 'path';
import type {PageToScrape} from '@/lib/chat-ai-assistant/types';
import {CATALOGUE_COLLECTIONS, isCatalogueCollection} from '@/lib/products/catalogue';

const SITE = 'https://ecovibefloors.com';
const LOCALES = ['bg', 'en'] as const;

interface PageDef {
    key: string;
    /** Path without locale. Empty string = home. */
    route: string;
    type: PageToScrape['type'];
    category: string;
    /** Folder under app/[locale]/ that must hold a page.tsx. Catalogue categories share [collection]. */
    appFolder: string;
}

const PAGE_DEFS: PageDef[] = [
    {key: 'home', route: '', type: 'home', category: 'general', appFolder: ''},
    {key: 'category-parquet', route: '/parquet', type: 'category', category: 'parquet', appFolder: 'parquet'},
    {key: 'category-hybrid-wood', route: '/hybrid-wood', type: 'category', category: 'hybrid-wood', appFolder: 'hybrid-wood'},
    ...CATALOGUE_COLLECTIONS.map((c) => ({
        key: `category-${c}`,
        route: `/${c}`,
        type: 'category' as const,
        category: c,
        appFolder: '[collection]',
    })),
    {
        key: 'what-is-parquet',
        route: '/parquet/what-is-oak-flooring',
        type: 'educational',
        category: 'parquet',
        appFolder: 'parquet/what-is-oak-flooring',
    },
    {
        key: 'what-is-hybrid-wood',
        route: '/hybrid-wood/what-is-hybrid-wood',
        type: 'educational',
        category: 'hybrid-wood',
        appFolder: 'hybrid-wood/what-is-hybrid-wood',
    },
    {key: 'certificates', route: '/certificates', type: 'certificates', category: 'general', appFolder: 'certificates'},
    {key: 'contact', route: '/contact', type: 'contact', category: 'general', appFolder: 'contact'},
];

export const PAGES_TO_SCRAPE: PageToScrape[] = LOCALES.flatMap((locale) =>
    PAGE_DEFS.map((d) => ({
        key: d.key,
        url: `${SITE}/${locale}${d.route}`,
        locale,
        type: d.type,
        category: d.category,
    }))
);

/** Returns a list of problems (empty = all good). */
export function assertRoutesExist(): string[] {
    const problems: string[] = [];
    for (const d of PAGE_DEFS) {
        const file = path.join(process.cwd(), 'app', '[locale]', d.appFolder, 'page.tsx');
        if (!fs.existsSync(file)) problems.push(`${d.route || '/'}: no page.tsx at ${file}`);
        if (d.appFolder === '[collection]' && !isCatalogueCollection(d.category)) {
            problems.push(`${d.route}: not a catalogue collection`);
        }
    }
    return problems;
}
