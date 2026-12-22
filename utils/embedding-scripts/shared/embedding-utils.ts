import type {Firestore} from 'firebase-admin/firestore';
import {FieldValue} from 'firebase-admin/firestore';
import type {ChunkMetadata} from '@/lib/chat-ai-assistant/types';
import {embedTexts, EMBEDDING_DIMENSIONS, EMBEDDING_MODEL_NAME, KNOWLEDGE_COLLECTION} from '@/lib/ai/config';

const EMBED_BATCH = 32; // mistral-embed accepts at most 32 texts per call
const WRITE_BATCH = 100;

export async function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Doc id from locale + source + part. Stable on purpose: a second run overwrites the same doc.
 * Firestore ids cannot hold "/", so any unsafe character becomes "-".
 */
export function knowledgeDocId(locale: string, source: string, part: string | number): string {
    const safe = (s: string | number) => String(s).replace(/[^A-Za-z0-9_.-]+/g, '-');
    return [locale, safe(source), safe(part)].join('__');
}

function isRateLimit(error: unknown): boolean {
    const e = error as {statusCode?: number; message?: string};
    return e?.statusCode === 429 || /429|rate limit|capacity/i.test(e?.message ?? '');
}

async function embedWithRetry(texts: string[], maxTries = 5): Promise<number[][]> {
    for (let attempt = 1; ; attempt++) {
        try {
            return await embedTexts(texts);
        } catch (error) {
            if (!isRateLimit(error) || attempt >= maxTries) throw error;
            const wait = Math.min(2000 * 2 ** attempt, 30000);
            console.log(`  ⏳ Rate limit, retry in ${wait}ms (try ${attempt}/${maxTries})`);
            await sleep(wait);
        }
    }
}

/** Embeds in batches of 32. Returns vectors in the same order as the texts. */
export async function embedBatched(texts: string[]): Promise<number[][]> {
    const out: number[][] = [];
    for (let i = 0; i < texts.length; i += EMBED_BATCH) {
        out.push(...(await embedWithRetry(texts.slice(i, i + EMBED_BATCH))));
        if (i + EMBED_BATCH < texts.length) await sleep(200);
    }
    return out;
}

/** Embeds the chunks, then writes them with set() so an existing doc with the same id is overwritten. */
export async function writeKnowledge(db: Firestore, chunks: ChunkMetadata[]): Promise<number> {
    let written = 0;
    for (let i = 0; i < chunks.length; i += WRITE_BATCH) {
        const slice = chunks.slice(i, i + WRITE_BATCH);
        const vectors = await embedBatched(slice.map((c) => c.text));
        const batch = db.batch();
        slice.forEach((c, idx) => {
            batch.set(db.collection(KNOWLEDGE_COLLECTION).doc(c.id), {
                text: c.text,
                embedding: FieldValue.vector(vectors[idx]),
                locale: c.locale,
                contentType: c.contentType,
                category: c.category,
                sourceId: c.sourceId,
                sourceUrl: c.sourceUrl,
                sourceTitle: c.sourceTitle,
                imageUrl: c.imageUrl ?? null,
                updatedAt: FieldValue.serverTimestamp(),
            });
        });
        await batch.commit();
        written += slice.length;
        console.log(`  ✓ Written ${written}/${chunks.length}`);
    }
    return written;
}

/**
 * Deletes docs of one content type whose id is not in `keepIds`.
 * Only touches KNOWLEDGE_COLLECTION, and only runs after the new docs are written.
 */
export async function removeStale(db: Firestore, contentType: string, keepIds: Set<string>): Promise<number> {
    const snap = await db.collection(KNOWLEDGE_COLLECTION).where('contentType', '==', contentType).select().get();
    const stale = snap.docs.filter((d) => !keepIds.has(d.id));
    for (let i = 0; i < stale.length; i += 400) {
        const batch = db.batch();
        stale.slice(i, i + 400).forEach((d) => batch.delete(d.ref));
        await batch.commit();
    }
    return stale.length;
}

export interface ScriptArgs {
    dryRun: boolean;
    only?: 'products' | 'pages';
}

export function parseArgs(args: string[]): ScriptArgs {
    const only = args.find((a) => a.startsWith('--only='))?.split('=')[1];
    return {
        dryRun: args.includes('--dry-run'),
        only: only === 'products' || only === 'pages' ? only : undefined,
    };
}

export function printHeader(title: string, args: ScriptArgs) {
    console.log(`\n🚀 ${title}`);
    console.log(`Mode: ${args.dryRun ? 'DRY RUN (no embedding calls, no writes)' : 'LIVE (writes to Firestore)'}`);
    console.log(`Embedding model: ${EMBEDDING_MODEL_NAME} (${EMBEDDING_DIMENSIONS} dimensions)`);
    console.log(`Target collection: ${KNOWLEDGE_COLLECTION}\n`);
}
