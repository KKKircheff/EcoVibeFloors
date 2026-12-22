/**
 * TypeScript types for Chat AI Assistant
 */

import { Timestamp } from 'firebase-admin/firestore';

export interface KnowledgeChunk {
  id: string;
  text: string;
  embedding: number[]; // 1024-dimensional vector (mistral-embed)

  // Metadata for filtering
  locale: 'en' | 'bg';
  contentType: 'product' | 'page' | 'document';
  category: string;

  // Source tracking
  sourceId: string;
  sourceUrl: string;
  sourceTitle: string;

  // Product-specific metadata (if contentType === 'product'). Never a price: the chat must not know prices.
  imageUrl?: string | null;

  // Timestamps
  updatedAt?: Timestamp;
}

export interface ChunkMetadata {
  /** Stable Firestore doc id: a second run overwrites the doc and never makes a double. */
  id: string;
  text: string;
  locale: 'en' | 'bg';
  contentType: 'product' | 'page' | 'document';
  category: string;
  sourceId: string;
  sourceUrl: string;
  sourceTitle: string;
  imageUrl?: string;
}

export interface PageToScrape {
  /** Unique per page (not per locale): part of the stable doc id. */
  key: string;
  url: string;
  locale: 'en' | 'bg';
  type: 'home' | 'category' | 'educational' | 'certificates' | 'contact';
  category?: string;
}

export interface VectorSearchResult extends KnowledgeChunk {
  similarity?: number;
}
