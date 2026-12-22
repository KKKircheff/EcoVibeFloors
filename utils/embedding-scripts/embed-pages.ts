/**
 * Builds the chat knowledge chunks for website pages (module, called by embed-knowledge.ts).
 * Scrapes the public live site with Jina, splits the text, and returns chunks with stable ids.
 * A page that fails or is empty goes into `errors`: the caller must stop the run and show the list.
 */

import {RecursiveCharacterTextSplitter} from '@langchain/textsplitters';
import type {ChunkMetadata, PageToScrape} from '@/lib/chat-ai-assistant/types';
import {PAGES_TO_SCRAPE, assertRoutesExist} from './pages-to-scrape';
import {knowledgeDocId, sleep} from './shared/embedding-utils';

const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 2000,
    chunkOverlap: 300,
    separators: ['\n\n', '\n', '. ', ' ', ''],
});

/**
 * Keeps only the page's own text. Product cards, image links and repeated labels are dropped:
 * every product has its own chunk, and a list of cards would push the real products out of the search top 5.
 */
export function cleanPageMarkdown(markdown: string): string {
    const lines = markdown
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .split('\n')
        .map((line) => line.trim());

    const kept: string[] = [];
    for (const line of lines) {
        // A card ends with its price line: remove everything back to the card title ("### Name").
        if (/^(Цена|Price)\s*:/i.test(line)) {
            const start = kept.findLastIndex((l) => /^### /.test(l));
            if (start >= 0) kept.length = start;
            continue;
        }
        if (/^#+ EcoVibe floors$/i.test(line) || /^(Немско|Нидерландско|Холандско) качество$|^(German|Dutch) quality$/i.test(line)) continue;
        kept.push(line);
    }
    return kept.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

async function scrapeAndChunkPage(page: PageToScrape, maxTries = 4): Promise<ChunkMetadata[]> {
    for (let attempt = 1; ; attempt++) {
        // No API key on purpose: Jina Reader is free without one. A key without credit answers 402.
        const response = await fetch(`https://r.jina.ai/${page.url}`, {headers: {Accept: 'application/json'}});

        if (response.status === 429 && attempt < maxTries) {
            const wait = Math.min(5000 * 2 ** attempt, 60000);
            console.log(`  ⏳ Jina rate limit, retry in ${wait}ms (try ${attempt}/${maxTries})`);
            await sleep(wait);
            continue;
        }
        if (!response.ok) throw new Error(`Jina answered ${response.status}`);

        const {data} = await response.json();
        const markdown = cleanPageMarkdown(data?.content ?? '');
        if (markdown.trim().length < 200) throw new Error('page text is empty or too short');

        const docs = await textSplitter.createDocuments([markdown]);
        return docs.map((doc, index) => ({
            id: knowledgeDocId(page.locale, `page-${page.key}`, index),
            text: doc.pageContent,
            locale: page.locale,
            contentType: 'page' as const,
            category: page.category || 'general',
            sourceId: page.key,
            sourceUrl: new URL(page.url).pathname,
            sourceTitle: markdown.match(/^#{1,2} (.+)$/m)?.[1] || data?.title || page.key,
        }));
    }
}

export interface PageBuild {
    chunks: ChunkMetadata[];
    /** locale → number of pages that worked */
    pagesOk: Record<string, number>;
    errors: string[];
}

export async function buildPageChunks(): Promise<PageBuild> {
    const errors = assertRoutesExist();
    const chunks: ChunkMetadata[] = [];
    const pagesOk: Record<string, number> = {};
    if (errors.length) return {chunks, pagesOk, errors};

    for (const page of PAGES_TO_SCRAPE) {
        try {
            console.log(`  Scraping: ${page.url}`);
            chunks.push(...(await scrapeAndChunkPage(page)));
            pagesOk[page.locale] = (pagesOk[page.locale] ?? 0) + 1;
        } catch (error) {
            errors.push(`${page.url}: ${error instanceof Error ? error.message : String(error)}`);
        }
        await sleep(300);
    }
    return {chunks, pagesOk, errors};
}
