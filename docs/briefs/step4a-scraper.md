# Brief — Step 4a: Ter Hürne scraper → local JSON (no database writes)

Part of the Ter Hürne replan. Context: `docs/replan-ter-hurne.md` (sections "Data sources" and "Website check results").
Steps 2–3 are done: Firestore is the only product source; the data model has `brand`, `productLine`, `series`,
`designFamily`, `origin`, `priceUnit`, `stock`; the pricing engine reads `product-costs/{slug}`.

## Goal

An **internal tool for the founder** (not part of the website) that reads every Ter Hürne product we sell
from terhuerne.com **while logged in with the founder's dealer account**, and saves one JSON file per product.
Nothing is written to Firestore or Storage in this step. Step 4b (later) imports the JSON.

## Which products

All article numbers from the price lists in `tmp/products-ter-heurne/price lists md.zip` (unzip into a scratch folder; never edit the zip):
`01_real_wood_parquet.md`, `01_uniquedesign_panels.md`, `02_hywood.md`, `02_silentdesign_acoustic_panels.md`,
`03_dureco_floor.md`, `03_silentdesign_livingwall.md`, `05_avatara_design_floor.md`, `06_soya_lvt.md`,
`divisio-room-divider-products.md`. **Skip** `04_iko_laminate.md` and `04_original_accessories.md` (not in scope).
Article numbers are 10 digits starting with `110`. Expect roughly 600.

## How

1. **Login once.** `login` command opens a headed Playwright Chromium at terhuerne.com. The founder logs in by hand.
   The script waits until he presses Enter in the terminal, then saves the session to `tmp/scraper/auth.json`
   (`storageState`). Treat that file like a password: it stays under `tmp/` (git-ignored). Never print its content.
2. **Find URLs.** Fetch `https://www.terhuerne.com/en/sitemap.xml` → sitemap index → `.xml.gz` parts. Needs cookies
   (a plain fetch loops on redirects; Playwright's request context with the saved session works). Product URLs look
   like `/en/{Name}/{articleNo}`. Map article number → URL. Report article numbers with no URL.
3. **Scrape** each product page with the saved session, **one page at a time, 1.5 s pause**, retry once on failure,
   and **resume**: skip article numbers that already have a JSON file (so a crash or a stop costs nothing).
4. **Per product JSON** in `tmp/scraper/output/{articleNo}.json`:
   - `articleNo`, `url`, `name`, `subtitle` (e.g. "ter Hürne - Hywood - EVO"), `ean`
   - `prices`: `rrp`, `netFrom1`, `netFromN`, `n` (pack count for the second price), `unit` (`m2` / `piece` / `pack`),
     `pricePerPack`, `surchargeNote` (e.g. "+4.9% surcharge"), `currency: "EUR"` — all numbers parsed, plus the raw strings
   - `dimensions` (L × W × H mm), `packContent` (e.g. 2.252 m², 6 pieces)
   - `specs`: every label → value pair under "Product characteristics" (keep the English labels as keys)
   - `description` (plain text)
   - `images`: full-size URLs (lazy-loaded: read `data-src` / `srcset`, take the largest), with their alt text, in page order
   - `downloads`: datasheet / DoP / certificate / installation PDF links with titles
   - `stock`: `status` text (e.g. "limited availability"), `units` if shown, `deliveryWeek` if shown
   - `scrapedAt`
   - Look at the **raw HTML** of 2–3 pages first (save them to `tmp/scraper/scratch/`) and write selectors from it.
5. **Summary** after a run: `tmp/scraper/summary.csv` — one row per article number: found?, name, rrp, netFrom1,
   image count, spec count, stock status, error. Print totals at the end.

Images are **not downloaded** in 4a (only URLs). Downloading + WebP + upload is step 4b.

## Where the code lives

`scripts/ter-hurne/` (TypeScript, run with `npx tsx`). Commands, e.g.:
- `npx tsx scripts/ter-hurne/scrape.ts login`
- `npx tsx scripts/ter-hurne/scrape.ts urls`
- `npx tsx scripts/ter-hurne/scrape.ts scrape [--only=1101281302,1101210400] [--limit=5]`
Use the installed `@playwright/test` package (Chromium). If the browser is missing, `npx playwright install chromium`.
Add a short `scripts/ter-hurne/README.md` with the commands in plain words.

## Hard rules

- No writes to Firestore or Storage. No changes to the website code (`app/`, `components/`, `lib/`, `types/`, `messages/`).
- `tmp/scraper/auth.json` is never printed, logged, copied out of `tmp/`, or committed.
- Polite: one page at a time, ≥ 1.5 s pause, stop after 5 errors in a row.

## Proof

- `npx tsc --noEmit` passes.
- Login needs the founder: the builder runs `urls` without login if the sitemap allows it, and asks the coordinator
  to have the founder run `login` once. Then `scrape --only=1101281302,1101210400,1101240500,1101312610,1101321101`
  (Hywood Ash Abisko, Sōya Pro, Sōya Perform, parquet, SilentDesign). Check: Ash Abisko has rrp 70.51,
  netFrom1 43.69, netFromN 38.99, n 36.
