# Brief — Step 3: data model for the Ter Hürne range + pricing engine

Part of the Ter Hürne replan. Full context and all decisions: `docs/replan-ter-hurne.md` (read it first).
Step 2 is done: Firestore `products` is the only runtime product source (`lib/firebase/admin-products.ts`).

## Goal

Prepare the code so Ter Hürne products can be added in step 4, and add the pricing engine.
**No product data is added or changed in this step. The live site must look exactly the same afterwards.**

## Part A — data model

1. **Collections** (`types/products.ts` `CollectionType`, `isValidCollection`, admin dropdowns, `messages/*.json` `collections.names` + admin labels):
   add `parquet`, `spc`, `lvt`, `dureco`, `wall-panels`, `room-divider`.
   Keep `oak`, `hybrid-wood`, `click-vinyl`, `glue-down-vinyl` for now (they are moved/removed in later steps).
2. **Patterns** (`ProductPattern`, `isValidPattern`, `messages/*.json` `patterns`, en + bg): add `tile`, `panel`, `slat`.
   BG labels: `tile` = "Плочи", `panel` = "Панели", `slat` = "Ламели". EN: "Tiles", "Panels", "Slats".
3. **Installation:** `installationSystem` must also allow products that are not floors (wall panels, slats, accessories).
   Add `'mounted'` to the TS union, the zod enum in `types/product.schema.ts` and `ProductForm.tsx`. Translations: BG "Монтаж на стена", EN "Wall-mounted".
4. **New optional fields** on `Product` (TS type + zod schema + admin form, all optional so existing products stay valid):
   - `brand`: `'ter-hurne' | 'dig' | 'hywood' | 'floer'`
   - `productLine`: string (e.g. `soya-1`, `soya-2`, `avatara`, `silentdesign`, `uniquedesign`, `livingwall`, `divisio`, `dureco`)
   - `series`: string (e.g. `pro`, `comfort`, `perform`, `solid`, `strong`, `silent`)
   - `designFamily`: string (e.g. `stone-tunis` — links LVT and SPC versions of the same design)
   - `origin`: `'nl' | 'de'`
   - `priceUnit`: `'m2' | 'piece' | 'pack'` (default `'m2'` when missing)
   - `stock`: optional `{ status: string; units?: number; checkedAt: string }` (scraped later; display decided later)
5. **Storage path map:** the `hybrid-wood → hy-wood` mapping exists in 3 copies (`lib/utils/getStorageUrl.ts`, `components/admin/products/ProductImageManager.tsx`, `components/admin/blog/StorageImagePicker.tsx`). Make it one shared helper used by all three. New collections map 1:1.

## Part B — pricing engine

Formula (decided with the founder):

```
shop price incl. VAT = (net × (1 + surchargePct/100) × margin + transport[priceUnit]) × (1 + vatPct/100)   (changed 2026-12-23: transport after the margin, default 5 €/m²)
```

- `net` = Ter Hürne "net from (PU) 1" buying price (the smaller discount).
- `margin` = `categoryMargins[collection]` if set, else `defaultMargin`.
- Round the result to 2 decimals (no "nice" rounding for now).

Storage (Firestore, **Admin SDK only**):
- `settings/pricing` → `{ surchargePct: 4.9, vatPct: 20, defaultMargin: 1.5, categoryMargins: {}, transport: { m2: 0, piece: 0, pack: 0 }, updatedAt }`
- `product-costs/{slug}` → `{ slug, sku, net, rrp, priceUnit, currency: 'EUR', source, updatedAt }`
- `firestore.rules` already ends with a deny-all catch-all, so both are closed to browsers. Do **not** add rules that open them.

Code:
- `lib/pricing/calculate.ts` — pure function `calculateShopPrice(cost, settings, collection)`; plus `rrpWarning(shopPriceInclVat, rrp, vatPct)` → true when the shop price is more than 10% above RRP incl. VAT.
- `lib/pricing/admin-pricing.ts` (server-only) — read/write `settings/pricing`, read `product-costs`.
- Admin page `app/[locale]/admin/(protected)/pricing/` — edit the settings (labelled fields, pending state, toast); a table of products **that have a cost doc**: net, RRP, calculated shop price, RRP warning icon; a "Recalculate prices" button that writes the calculated `price` into `products/{slug}` and revalidates those pages (reuse `revalidateProduct`). Confirm with a real MUI dialog.
- Add the page to the admin navigation.
- With 0 cost docs today, the table is empty (show an empty state) and the button changes nothing.

## Hard rules for this step (not waived, even in vibe mode)

1. **Buying prices (`net`) and the pricing settings never reach public pages or public product docs.** Only the calculated `price` is written to `products`. Only server code under the protected admin area reads `product-costs` and `settings/pricing`.
2. Every server action that reads or writes pricing data checks the caller is an admin, using the same mechanism the existing admin area uses (find it; `lib/admin-config.ts` `isAdminEmail`). Verify the `origin` header (CLAUDE.md server-action rule) and re-validate all inputs server-side (numbers, ranges: surcharge 0–100, VAT 0–100, margins 1–10, transport ≥ 0).
3. No product data is created, changed or deleted in this step. Do not run seed or embedding scripts. Do not start the dev server.

## Proof

- `npx tsc --noEmit` and `npm run build` pass.
- A tiny node/tsx check of `calculateShopPrice` with the example: net 43.69 €/m², surcharge 4.9 %, transport 0, margin 1.5, VAT 20 % → (43.69 × 1.049) × 1.5 × 1.2 = **82.50** (rounded).
- Grep: no public page / client component imports `lib/pricing/admin-pricing.ts` or reads `product-costs`.
- After code changes: `graphify update .`
