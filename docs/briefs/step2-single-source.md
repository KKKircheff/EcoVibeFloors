# Brief — Step 2: Firestore becomes the only runtime product source

Part of the Ter Hürne replan. Full context and all decisions: `docs/replan-ter-hurne.md` (read it first).

## Goal

Today the site reads products from two places:
- **Firestore** `products` (doc ID = slug): product detail pages, pattern listing pages, admin panel.
- **Static TS files** `collections/*.ts` (via `utils/products/*`): /collections grid, product counts, collection card images, style card images, blog sidebar, sitemap, AI embeddings.

After this step, **every runtime read goes to Firestore** (via `lib/firebase/admin-products.ts`, server-only, Admin SDK).
`collections/*.ts` stay only as seed input for `utils/seed-firestore.ts`. No page imports them any more.

## Must NOT change in this step

- No new collections, no Ter Hürne data, no Floer removal (later steps).
- URLs, page look, and product data stay the same. The site must look and behave exactly as now.
- Do not write to Firestore. Do not run the seed scripts.

## Known places to switch (from the code map, verify each)

- `utils/products/getProducts.ts` (:10-54) — imports TS files incl. `collections/json-backup/hybrid-wood.ts`; `getAllProducts()` spreads `hyWoodCollection` AND the legacy `hybridWoodCollection` → 19 old Floer hybrid items appear by mistake. After the switch they must be gone (Firestore is the truth).
- `utils/products/getCollections.ts` (:31-125) — collection cards; hard-coded card SKUs. Keep the config (names, patterns, card SKUs), but counts/images must come from Firestore.
- `utils/products/getProductBySlug.ts`, `utils/products/hybrid-wood.ts`, `hy-wood.ts`, `oak.ts`.
- `lib/utils/getCollectionCardImages.ts`, `lib/utils/getStyleCardImages.ts`.
- `app/[locale]/collections/(sections)/CollectionsGrid.section.tsx` (counts).
- `app/[locale]/hybrid-wood/(sections)/HybridWoodStyles.section.tsx`, `app/[locale]/oak/(sections)/OakStyles.section.tsx`, `OakPatterns.section.tsx`.
- `app/[locale]/blog/[slug]/(sections)/BlogSidebar.section.tsx`.
- `app/sitemap.ts` (:3, :34-40, :115) — must list Firestore products only.
- `utils/embedding-scripts/embed-products.ts` — read Firestore instead of TS (script only; do not run it).
- `scripts/seed-products-to-firestore.ts` — uses doc ID = **sku** (wrong; creates duplicates). Delete it. `utils/seed-firestore.ts` (doc ID = slug) is the only seed script.

## Rules

- Follow `CLAUDE.md` (Atomic design, `@/` imports, server-only Admin SDK, functions not classes, comments explain WHY).
- Firestore `Timestamp` must not reach Client Components — use the existing `serialize()` in `lib/firebase/admin-products.ts`.
- Prefer one cached server helper (e.g. `getAllProducts()` with React `cache`) over many queries per page.
- Build-time reads: JS filtering is preferred over new composite indexes (see `docs/claude/firebase-products.md`).

## Proof

- `npx tsc --noEmit` passes.
- `npm run build` passes.
- Check: no file outside `utils/seed-firestore.ts` imports from `collections/*.ts` or `collections/json-backup/*` (grep).
- Product counts on /collections match Firestore. The sitemap no longer contains the 19 legacy Floer hybrid items.
- After code changes: `graphify update .`
