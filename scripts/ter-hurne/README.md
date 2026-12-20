# Ter Hürne scraper (internal tool)

Reads product pages on terhuerne.com with the founder's dealer login. Saves one JSON file per product.
It writes nothing to Firestore or Storage. Run all commands from the repo root.

## Commands

Prices are NOT scraped. The scraper reads public pages only. `listPrice`, `unit`, `productLine` and `section`
come from the price-list md files. Step 1 (login) is optional and not needed.

1. (Optional, unused) Log in once. A browser opens. Log in by hand. Then press Enter in the terminal.
   `npx tsx scripts/ter-hurne/scrape.ts login`
   The session is saved in `tmp/scraper/auth.json`. It works like a password. Never share it.

2. Find the product URLs for our price-list article numbers. It lists the ones it cannot find.
   `npx tsx scripts/ter-hurne/scrape.ts urls`

3. Scrape. One page at a time, 1.5 s pause. Files that already exist are skipped, so you can stop and start again.
   - Test set: `npx tsx scripts/ter-hurne/scrape.ts scrape "--only=1101281302,1101210400,1101240500,1101312610,1101321101"`
   - First 10 only: `npx tsx scripts/ter-hurne/scrape.ts scrape --limit=10`
   - Everything (about 532 products): `npx tsx scripts/ter-hurne/scrape.ts scrape`
   - Redo existing files: add `--force`

   In PowerShell, put quotes around `--only=...` when it has commas.

4. Save raw page HTML to `tmp/scraper/scratch/` (for fixing selectors):
   `npx tsx scripts/ter-hurne/scrape.ts dump "--only=1101281302"`

## Output (all under `tmp/scraper/`, git-ignored)

- `output/{articleNo}.json` — one file per product
- `summary.csv` — one row per article: found, name, prices, image count, spec count, stock, error
- `urls.json` — article number → product URL
- `price-lists/` — price lists unzipped from `tmp/products-ter-heurne/price lists md.zip`

The scraper stops after 5 errors in a row. If the login expires, run `login` again, then `scrape`. Finished files stay.
If the browser is missing: `npx playwright install chromium`.
