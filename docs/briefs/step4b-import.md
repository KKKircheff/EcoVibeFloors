# Brief — Step 4b: import scraped Ter Hürne data into Firestore + Storage

Part of the Ter Hürne replan. Read `docs/replan-ter-hurne.md` first (decisions, discount groups, storage protections).
Input: `tmp/scraper/output/{articleNo}.json` (532 files; schema written by `scripts/ter-hurne/extract.ts` — read it) and
`tmp/scraper/summary.csv`. Done before: Firestore is the only runtime source; data model has the catalogue fields;
pricing engine exists (`lib/pricing/*`, admin Pricing page, `product-costs`, `settings/pricing`).

## Goal

A re-runnable import tool in `scripts/ter-hurne/` that turns the scraped JSON into:
1. **product docs** in Firestore `products` (doc ID = slug),
2. **cost docs** in `product-costs/{slug}` (secret, Admin SDK only),
3. **images** in Storage,
— with a **dry run by default**. Nothing is written without `--write`. The founder approves the dry-run report first.

## Mapping (price-list file → collection)

| Source | `collection` | `productLine` | `series` | `pattern` | Discount group |
|---|---|---|---|---|---|
| `01_real_wood_parquet` | `parquet` | `naturholz` | EVO / OLIO … (from section) | `plank` / `herringbone` / `chevron` (from design) | standard |
| `02_hywood` | `hybrid-wood` | `hywood` | from section | from design | standard |
| `03_dureco_floor` | `dureco` | `dureco` | `strong` / `silent` | `plank` or `tile` (Stone Edition) | standard |
| `06_soya_lvt` Pro, Comfort | `lvt` | `soya-1` / `soya-2` | `pro` / `comfort` | `plank` / `tile` / `herringbone` / `chevron` | standard |
| `06_soya_lvt` Perform, Solid | `spc` | `soya-1` / `soya-2` | `perform` / `solid` | same | standard |
| `05_avatara` Pro | `lvt` | `avatara` | `pro` | `plank` / `tile` | standard |
| `05_avatara` Perform | `spc` | `avatara` | `perform` | `plank` / `tile` | standard |
| `02_silentdesign_acoustic_panels`, `01_uniquedesign_panels` | `wall-panels` | `silentdesign` / `uniquedesign` | from section | `panel` | standard |
| `03_silentdesign_livingwall` | `wall-panels` | `livingwall` | from section | `accessory` (new) | accessories |
| `divisio-room-divider-products` slats | `room-divider` | `divisio` | — | `slat` | divisio |
| Divisio strips / sets | `room-divider` | `divisio` | — | `accessory` | divisio |

- All: `brand: 'ter-hurne'`, `origin: 'de'`, `sku` = article number, `gtin` = EAN.
- `designFamily` = kebab of the decor name without format words (e.g. "Stone Tunis" → `stone-tunis`), so LVT and SPC versions of one design link.
- `priceUnit`: `m2` when the pack shows m² (`packContent.m2`), else `piece`.
- `installationSystem`: glue-down for 2.5 mm Pro; click for click/LOCKitEASY/CLICKitEASY/SmartConnect; `mounted` for wall-panels and room-divider.
- New pattern `accessory`: add to `ProductPattern` + `messages` (BG "Аксесоари", EN "Accessories"). Keep `isValidPattern`'s runtime list unchanged (no new public routes yet).
- **Slug**: `{name-kebab}-{articleNo}` (names repeat across Sōya 1/2, Pro/Perform; the article number keeps it unique).

## Existing Hywood products — do NOT overwrite

The 66 existing `hybrid-wood` docs have `sku` = article number and hand-written Bulgarian texts and their own images.
- Match by `sku`. For a match: **only** add the catalogue fields (`brand`, `productLine`, `series`, `designFamily`, `origin`, `priceUnit`)
  and create its `product-costs` doc. **Never** change its slug, texts, images, pattern or price.
- Hywood articles with no existing doc → create as new (draft).
- Existing Hywood docs not in the price list → list them in the report only (maybe discontinued). Do not delete or change them.

## New products are drafts

- New docs get `metadata.status = 'draft'`.
- **Public readers must skip drafts**: in `lib/firebase/admin-products.ts`, the functions used by public pages, sitemap and
  collection cards exclude `metadata.status === 'draft'` (missing status = published, so all current products stay visible).
  The admin panel still lists drafts (it uses `lib/firebase/db.ts`).
- Texts for new products: `i18n.en` name/description from the scrape (description may be short); `i18n.bg.name` = product name
  (names are not translated, see `docs/brand/glossary.md`); `i18n.bg.description` empty (filled later by the A/B text step);
  minimal `seo` (title = name + line) so the schema validates.
- `specifications`: map dimensions, usage class, wear layer, underfloor heating, water resistance, warranty, certificates
  where the scraped `specs` have them. Keep all raw `specs` in `specifications.general` too.
- `price`: calculated with `calculateShopPrice` and the current `settings/pricing` (defaults if the doc does not exist).

## Costs and discount groups

- `product-costs/{slug}`: `{ slug, sku, listPrice, discountGroup, net, rrp, priceUnit, currency: 'EUR', source: 'price-list 2026-07-01', updatedAt }`
  with `net = listPrice × (1 − discount)` and `rrp = listPrice × 1.049`. For Divisio the file holds RRP incl. surcharge: `listPrice = rrp / 1.049`.
- Add `discountGroups: { standard: 35, accessories: 42, divisio: 23 }` to `settings/pricing` (type, defaults, admin Pricing form with
  labelled fields 0–90, server-side validation). "Recalculate prices" recomputes `net` from `listPrice` + group when `listPrice` exists.

## Images

- **All images** of each product (founder decision 2026-12-20; 1–25, avg ~7, ≈0.7 GB total), in page order. Already WebP. The founder picks the main image later in admin.
- Download → `sharp` → two WebP sizes: `full` (max 1600 px wide, quality 80) and `thumbnail` (400 px, quality 75).
- Upload to `products/{storageCollection}/{pattern}/{sku}/{full|thumbnail}/{file}` (use the shared helper from step 02a). Product `images` = file names.
- Skip images that already exist in Storage (re-runnable). Skip all images for matched existing Hywood products.
- Cache downloads in `tmp/scraper/images/` so a re-run does not download again. Polite: one download at a time, short pause.

## Storage protections (from the plan)

- `next.config.ts`: `images.qualities` 100 → 80 (check no component passes `quality={100}`; change those to 80).
- `storage.rules`: `products/` and `authors/` writes only when `request.resource.contentType.matches('image/.*')` and `request.resource.size < 5 * 1024 * 1024`.
  Edit the file only. **Do not deploy** — the founder deploys rules himself.

## Commands

- `npx tsx scripts/ter-hurne/import.ts` → dry run: writes `tmp/scraper/import-report.md` + `import-plan.json` (counts per collection/pattern/series,
  new vs matched Hywood, discontinued Hywood, priceUnit counts, image counts, 5 sample product docs, 5 sample cost docs with net/rrp/price).
- `npx tsx scripts/ter-hurne/import.ts --write [--only=…] [--limit=N] [--skip-images]` → real write.

## Hard rules

- Dry run by default. **The builder never runs `--write`** — the coordinator asks the founder first.
- Never overwrite existing products' texts, slugs, images or prices. Never delete anything.
- Buying prices only in `product-costs`. Never in `products`.
- No dev server. No seed or embedding scripts. Do not deploy rules or the site.

## Proof

- `npx tsc --noEmit` and `npm run build` pass (public pages unchanged: drafts hidden, sitemap unchanged).
- Dry run over all 532 → report; check Ash Abisko 1101281302: matched existing Hywood doc, net = 67.22 × 0.65 = 43.69, rrp 70.51.
- After code changes: `graphify update .`
