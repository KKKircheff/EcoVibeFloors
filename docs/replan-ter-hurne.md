# Website replan — Ter Hürne range (decisions)

Decided with the founder on 2026-12-19/20. Nothing is built yet. This file is the source of truth for the rebuild.

## Supplier changes

- **Stop:** Floer (click vinyl, glue-down vinyl).
- **Keep:** DIG oak, Hywood.
- **Add (Ter Hürne):** parquet, Dureco, SPC, LVT, wall/acoustic panels, Divisio room divider.
- **Not added:** Ikō laminate (not requested).

## Categories, names (Bulgarian is the main market)

| Collection (URL) | Menu label (BG) | Page title / H1 (BG) |
|---|---|---|
| `oak` + Ter Hürne parquet | Паркети | Паркети от естествено дърво – немски и нидерландски |
| `hybrid-wood` | Хибриден паркет | Hywood – хибриден паркет с истинско дърво |
| `dureco` | Dureco | Dureco – водоустойчив дизайнерски под |
| `spc` | SPC подове | SPC – твърди винилови подове |
| `lvt` | LVT подове | LVT – винилови подове |
| `wall-panels` | Стенни панели | Стенни и акустични панели |
| `room-divider` | Divisio | Divisio – преграда от ламели |

- URLs stay **English** (`/bg/spc`, `/bg/parquet`). No Cyrillic, no transliteration.
- "SPC" is never called "каменен композит": Ter Hürne only says "rigid"; the claim is unproven.
- Parquet is **one merged category** (DIG + Ter Hürne). Not "Дъбови": Ter Hürne parquet also has ash, beech and walnut.

## SPC / LVT split (by build type, not by brand)

| Series | Build | Category |
|---|---|---|
| Sōya Pro, Avatara Pro | 2.5 mm, glue-down | LVT |
| Sōya Comfort | 9.1 mm, click on HDF, cork | LVT (click) |
| Sōya Perform, Sōya Solid, Avatara Perform | 6 mm rigid, click | SPC |

Counts (price list 01.07.2026, matches terhuerne.com): LVT 138, SPC 104.
Sōya = PVC vinyl. Avatara = Talcusan® (not vinyl). Do not claim "PVC-free" until verified on terhuerne.com.
Same design in both builds (e.g. Stone Tunis Pro + Perform) → product page links "also available as SPC/LVT" via `designFamily`.

## URL structure

`/{collection}/{look}/{slug}` — the middle level is the **look**: `plank`, `tile`, `herringbone`, `chevron`, `panel`.
Series (pro/comfort/perform/solid) is a **filter**, not part of the URL.
Old Floer URLs `/click-vinyl/*` and `/glue-down-vinyl/*` → 301 redirect to `/lvt` and `/spc`.

## Data model changes (reuse existing structure)

Keep: Firestore `products` (doc ID = slug), Storage `products/{collection}/{pattern}/{sku}/{size}/`, admin panel, revalidation.
Add:
- collections: `spc`, `lvt`, `parquet` (**decided: DIG oak + Ter Hürne parquet together**; `/oak/*` → 301 to `/parquet/*`; oak treatments code must follow), `dureco`, `wall-panels`, `room-divider`; remove `click-vinyl`, `glue-down-vinyl`.
- pattern: `tile`, `panel`.
- fields: `brand` (`ter-hurne` | `dig` | `hywood`), `productLine` (`soya-1` | `soya-2` | `avatara` | …), `series`, `designFamily`, `origin` (`nl` | `de`), `priceUnit` (`m2` | `piece` | `pack`).

## Filters

- **Паркети:** Произход (НЛ/ДЕ), Дървесина, Финиш, Качество/Grade, Система, Дебелина, Дължина (ranges), Ширина (ranges).
- **SPC / LVT:** Марка (Sōya/Avatara), Серия, Визия, Система, Дебелина.
- **Хибриден паркет:** Колекция, Финиш, Визия.
- **Dureco:** Версия (Strong 12 mm / Silent 7 mm с корк), Визия (дърво / камък), Колекция.
- **Стенни панели:** Тип (акустични / декоративни / LivingWall), Дървесина (дъб / орех), Цвят, Формат (панел / дълъг панел / квадрат).
- **Divisio:** Декор (Oak New York / Uni black / Uni white), Тип (ламела овал / квадрат / монтажен профил / комплект).
- Origin stickers (NL/DE flag PNGs): the founder designs them. Sticker text: **"Немско качество" / "Холандско качество"** (marketing, no factory claim).
- Origin filter (neutral data): **"Произход: Германия / Нидерландия"**.

## Pricing

```
shop price (incl. VAT) = (buying price × (1 + surcharge %) × margin + transport per unit) × 1.20
```

- Settings: surcharge % (now 4.9%), transport per unit type (€/m², €/piece), margin (global + optional per-category override).
- Buying prices live in an **admin-only** store, never in public product docs.
- Admin warns when a shop price is far above the Ter Hürne RRP.
- Prices shown **with VAT** (Bulgarian consumer law).

## Data sources

- **Product details + prices + images:** Playwright scraper of terhuerne.com, **logged in with the founder's dealer account** (founder logs in once by hand; session saved to a local, git-ignored file — treat it as a password). No AI tokens. Polite rate. Re-runnable.
- **Buying price base:** the **"net from (PU) 1"** price (smaller discount). Not the "from (PU) N" price (e.g. 36 packs). Confirmed from the logged-in page: e.g. Ash Abisko 1101281302 → RRP €70.51, net from 1 PU €43.69, from 36 PU €38.99, "+4.9% surcharge" on top; all excl. VAT and shipping.
- **Images:** from the website product pages (8–40 per product) → WebP (thumbnail + full) → Storage. Base on `scripts/upload-vinyl-images-to-firebase.js`. B2B portal only if website images turn out too small.
- Price lists (md) in `tmp/products-ter-heurne/` = cross-check. The PDFs are not read.

### Update 2026-12-20 — no login, prices from price lists + discount groups

Login-based scraping was dropped (the automated login was blocked). The scraper reads **public** product pages only
(specs, description, images, downloads, EAN). Prices come from the price-list md files (`listPrice`, excl. VAT, before surcharge).
Verified on 8 logged-in product pages (founder screenshots), exact to the cent:

- **RRP (site) = listPrice × 1.049** (the 4.9% surcharge) for every product.
- **Buying price = listPrice × (1 − discount of the product's group):**

| Discount group | from 1 PU (our base) | from N PU | Products |
|---|---|---|---|
| `standard` | **35%** | 42% | Parquet, Hywood, Dureco, Sōya, Avatara, SilentDesign panels (UniqueDesign assumed — not yet verified) |
| `accessories` | **42%** | 52% | LivingWall, wall & ceiling accessories |
| `divisio` | **~23%** | ~30% | Divisio (from `wall-prices-internal.csv`; its file has RRP incl. surcharge, no list price → listPrice = RRP / 1.049) |

- Wall panels are priced **per m²**; LivingWall accessories per piece (SET).
- Pricing settings get `discountGroups` (editable in admin). Import stores `listPrice` + `discountGroup` in `product-costs`; `net` = listPrice × (1 − discount). Changing a discount + "Recalculate" updates all prices.
- Stock levels are not available without login → dropped for now.

### Stock and availability (founder, 2026-12-20)

- **The website never shows stock or delivery times** (matches `docs/brand/rules.md` rule 2).
- Flow: the customer sends a request (basket) or calls → the founder checks availability on the Ter Hürne portal → answers with the real delivery time.
- A price-list entry only means "can be ordered", not "in stock".
- Discontinued products: re-run the public scraper monthly; a product page that disappears → set `metadata.status = 'archived'` (hidden).
- **Archived products are hidden** on public pages, like drafts.
- Later option: ask Ter Hürne for an official dealer stock feed (file/API).

## Website check results (2026-12-20)

- terhuerne.com product pages (sample of 9 lines): EAN, dimensions, ~22–33 spec fields, ~8–40 images, datasheets on all. **No prices anywhere** → prices only from price lists.
- English descriptions are thin or shared per collection (Hywood, UniqueDesign almost empty). Not a problem: we write our own Bulgarian texts.
- Full product list: `https://www.terhuerne.com/en/sitemap.xml` (needs a cookie jar, else redirect loop) → 1,476 product URLs `/en/{Name}/{articleNo}`. Filter by our price-list article numbers.
- Images are lazy-loaded: read `data-src` / `srcset`, not `src`. Check raw HTML for spec markup before writing selectors.
- **PDF not needed** for specs. Only consider it later for richer collection-level texts.

## Code map — where product data is used (risks)

1. **Two data sources.** Product + pattern pages and admin read Firestore. The /collections grid, counts, card images, blog sidebar, sitemap and AI embeddings read `collections/*.ts`. → **DECIDED: clean up first — Firestore becomes the only runtime source**; TS files only for the first seed.
2. **`product.collection` must equal the route folder name** (ProductCard, revalidation, sitemap build URLs from it).
3. **Closed lists:** `CollectionType`, `ProductPattern`, `isValidPattern`, zod `installationSystem`, `generateStaticParams` pattern lists, `messages.patterns` keys, admin dropdowns, storage path maps (3 copies: `lib/utils/getStorageUrl.ts`, `ProductImageManager.tsx`, `StorageImagePicker.tsx`).
4. **Floer removal touches:** BlogSidebar (`spc-lvt` → `/click-vinyl`), `getProducts.ts` + `utils/products/hybrid-wood.ts` import `json-backup/hybrid-wood.ts` (19 old Floer hybrid items still shown), `getCollections.ts` FLR SKUs, Homecards, `i18n/routing.ts` navRoutes/PathNames, sitemap, `pages-to-scrape.ts`, `public/llms.txt`, chat prompt, localStorage sample baskets with Floer patterns, 301s in `next.config.ts`.
5. **Two seed scripts:** `utils/seed-firestore.ts` (doc ID = slug, correct) vs `scripts/seed-products-to-firestore.ts` (doc ID = sku, creates duplicates) → delete or align the second.
6. AI chat embeddings: done 2026-12-22. New collection `chat-knowledge` (Mistral). The old `project-knowledge` (Floer data) is no longer read.
- No tests cover products/routes. Safety net = `npx tsc --noEmit` + `npm run build`.

## Bulgarian description quality

- Best hand-written BG texts are in **`collections/glue-down-vinyl.ts`** (Floer, 18 unique, ~540 chars). **Extract them to a reference file BEFORE deleting Floer.** Examples: `village-langelo-landelijk-oak`, `village-wateringen-white-oak`.
- Also good: `collections/hy-wood.ts` (`classic-evo-hy-wood-oak-mojave`), `collections/oak.ts` (`oak-a0002143`), `docs/floer/bulgarian-chatGTP-rewrite-summary.md`.
- Export Firestore texts too: admin edits may be newer than the TS files.

## A/B test for new BG descriptions

- Same input for each writer: product specs + collection facts + the BG reference texts + `docs/translation-context/`.
- Writers: **Claude Opus (decided)** vs Google Gemini via Antigravity in a second herdr pane.
- ~5 products from different lines. Texts labelled A/B (blind). The founder picks; the winner writes the rest.

## Sales model (founder, 2026-12-20)

- **No samples by post.** The call to action is **"call our mobile showroom"** (a consultant with a van of samples visits the customer).
- **Market: Sofia first.** Other cities later. Samples by post maybe later — not decided.
- **The basket stays** (founder, 2026-12-20): it is a request list — the customer collects the products they are
  interested in and sends one request. Not samples by post. In step 5, check its wording says "запитване" (request),
  not "мостри по пощата", and add the mobile-showroom call to action next to it.

## Brand kit (`docs/brand/`, copied 2026-12-20) — verify, do not trust blindly

The marketing studio is still in development. Known gaps vs. this plan:
1. `products/ter-hurne.md` has no **Dureco**, **wall panels** (SilentDesign, UniqueDesign, LivingWall) or **Divisio** → add facts from the scraped data in step 4b/5.
2. **SPC naming conflict:** the kit says "keep SPC out of Ter Hürne claims" and calls Avatara "дизайнерска настилка" (not vinyl, Talcusan).
   This plan has a page "SPC – твърди винилови подове" that also lists Avatara Perform. → Decide in step 5: page title must not call
   Avatara "vinyl" (e.g. "SPC и твърди дизайнерски подове", or label Avatara cards "дизайнерска настилка").
3. Links to `/bg/oak` become `/bg/parquet` after step 5.
4. `brand.md` "Open questions" section is still open (eco claims, underfloor heating claims, delivery terms).
Rules that already match this plan: no prices in texts, prices only for logged-in users (`AuthenticatedPrice`), no stock claims, no Floer, eco claims need proof, mobile showroom Sofia.

## Storage protections (approved 2026-12-20, apply in step 4b)

- **All images per product** (founder changed this 2026-12-20; avg ~7, max 25, ≈0.7 GB); scraped images are already WebP. Two sizes: full (max 1600 px) + thumbnail (400 px).
- `next.config.ts` `images.qualities` 100 → **80**.
- `storage.rules`: writes only `image/*`, max **5 MB** per file.
- Founder: set a Google Cloud **budget alert** (e.g. €5/month).

## Build order

1. Extract the best BG texts to a reference file (safe, changes nothing).
2. Clean-up: Firestore becomes the only runtime product source.
3. Data model: new fields, `parquet` collection, pricing formula + admin price settings (buying prices admin-only).
4. Scraper (sitemap → product pages → JSON) + A/B description test (Opus vs Gemini/Antigravity).
5. New pages one by one: SPC, LVT, parquet, Dureco, wall panels, Divisio.
6. Remove Floer code + 301 redirects. **Floer data is NOT deleted:** move Firestore docs to a `products-archive` collection (site never reads it). Floer images stay in Storage.
After each step: `npx tsc --noEmit` + `npm run build`, then `graphify update .`.

## Product texts (decided 2026-12-20)

- Writer: **Gemini in Antigravity ("Gemini Helium", effort high)** — won the blind A/B test vs Claude Opus 4:1.
- Bulgarian and English are written **separately from the facts** (never translated from each other) — blind test 6:2 for separate.
- Pipeline: `tmp/texts/` (make_batches.py → 27 batches, run.sh bg|en, check.py, check_ai.py; briefs brief-bg.md / brief-en.md).
  Hywood keeps the founder's texts. Banned words: `docs/brand/banned-words.txt`.
- **Later test:** other Gemini models and low thinking effort (cheaper/faster) on one batch, compared blind.

## Open points

1. Check website image quality on a few products; use B2B only if too small.
2. Optional: scrape stock status ("limited availability", units, delivery week) → show "в наличност / по поръчка" or warn the admin. Decide later.
