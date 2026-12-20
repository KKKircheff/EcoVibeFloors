import {google} from '@ai-sdk/google';
import {mistral} from '@ai-sdk/mistral';
import {embed, embedMany} from 'ai';

// ─── Swap models here ────────────────────────────────────────────────────────
// Chat = Mistral (reads MISTRAL_API_KEY). Embeddings stay on Gemini: stored vectors are 1536-dim Gemini,
// so changing the embedding model needs a new vector index.
export const chatModel = mistral('mistral-small-latest');
export const embeddingModel = google.textEmbeddingModel('gemini-embedding-001');
export const EMBEDDING_DIMENSIONS = 1536;
// ─────────────────────────────────────────────────────────────────────────────

const embeddingProviderOptions = {
    google: {outputDimensionality: EMBEDDING_DIMENSIONS},
} as const;

export async function embedText(text: string): Promise<number[]> {
    const {embedding} = await embed({
        model: embeddingModel,
        value: text,
        providerOptions: embeddingProviderOptions,
    });
    return embedding;
}

export async function embedTexts(texts: string[]): Promise<number[][]> {
    const {embeddings} = await embedMany({
        model: embeddingModel,
        values: texts,
        providerOptions: embeddingProviderOptions,
    });
    return embeddings;
}
