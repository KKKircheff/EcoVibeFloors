# Chat knowledge (RAG)

The chat answers from a Firestore collection called `chat-knowledge`.
Texts are turned into vectors with Mistral `mistral-embed` (1024 dimensions).
The chat route (`app/api/chat/route.ts`) searches it with Firestore vector search, then Mistral writes the answer.
The collection name and the model live in one place: `lib/ai/config.ts`.

## Build the knowledge

```bash
npm run chat:embed:dry   # counts + sample texts, no embedding calls, no writes
npm run chat:embed       # live: embeds and writes to Firestore
```

Options: `--only=products` or `--only=pages`.

- **Products:** every public product in Firestore `products` (drafts, archived and Floer are left out).
  One text per product and language. No prices. Links are the real page routes.
- **Pages:** the list is in `pages-to-scrape.ts` (home, category pages, what-is pages, certificates, contact; bg + en).
  Jina reads their text from the live site (free, no key). Product cards are cut out. If a page fails, the run stops with the list of failed pages.
- Doc ids are stable (`locale__source__part`), so a second run overwrites and never makes doubles.
  Docs of a source that is gone are removed, only inside `chat-knowledge`, after the new docs are written.

## Extra documents

```bash
npx tsx utils/embedding-scripts/embed-documents.ts --file=guide-bg.md
```

Reads files from `utils/embedding-scripts/docs/` (.md, .txt, .pdf). Locale comes from the `-en` / `-bg` file suffix.

## Needed in `.env`

`MISTRAL_API_KEY` and the `FIREBASE_*` admin keys.

## Vector index

`firestore.indexes.json` holds the index for `chat-knowledge` (locale + embedding, 1024, flat).
Deploy it once, and wait until it is READY before the chat can search the new collection.

## Rollback

The old collection `project-knowledge` (1536 dims) is not touched. To go back, set `KNOWLEDGE_COLLECTION`
and the embedding model in `lib/ai/config.ts` to the old values.
