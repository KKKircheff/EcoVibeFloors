import {mistral} from '@ai-sdk/mistral';
import {embed, embedMany} from 'ai';

// ─── Swap models here ────────────────────────────────────────────────────────
// Chat and embeddings both use Mistral (reads MISTRAL_API_KEY).
// WHY a collection constant: stored vectors only match the model that made them. A new embedding model
// means a new collection name and a new vector index, so the old data stays usable for rollback.
export const chatModel = mistral('mistral-small-latest');
export const EMBEDDING_MODEL_NAME = 'mistral-embed';
export const embeddingModel = mistral.textEmbeddingModel(EMBEDDING_MODEL_NAME);
export const EMBEDDING_DIMENSIONS = 1024;
export const KNOWLEDGE_COLLECTION = 'chat-knowledge';
// ─────────────────────────────────────────────────────────────────────────────

export async function embedText(text: string): Promise<number[]> {
    const {embedding} = await embed({model: embeddingModel, value: text});
    return embedding;
}

export async function embedTexts(texts: string[]): Promise<number[][]> {
    const {embeddings} = await embedMany({model: embeddingModel, values: texts});
    return embeddings;
}
