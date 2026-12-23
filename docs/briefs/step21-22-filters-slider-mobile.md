# Brief — Steps 21 and 22: filters, phone slider, small phone fixes

Decided with the founder on 2026-12-23. Two builds, one after the other. No deploy before both are done and the founder says yes.
Rules: `AGENTS.md`, `docs/claude/ui-patterns.md`. Reuse the existing parts. No new library.

## Step 21 — Filters

Today: `CategoryProducts` → `FilterableProductGrid` exists only on category pages, 5,800 px down (phone: 8,950 px), not fixed on scroll.
Pattern pages (`/spc/plank`, `/parquet/[pattern]`, `/hybrid-wood/[pattern]`) use a plain `ProductGrid` without filters.

1. **Pattern pages get the same filters.** A filter with only one value stays hidden (`visible` already does this).
2. **Category pages:** the product list moves up, right after the type cards. Info texts, FAQ and showroom block go below it.
   The home page links to `#info`: keep that anchor working.
3. **24 products first, then a "Покажи още" / "Show more" button** (24 more each time). Filters and the count always work on the full list.
   Changing a filter goes back to the first 24. Coming back from a product page keeps the filters (URL) and, if simple, the position.
4. **Desktop (md+):** filter column on the left, sticky under the navbar (`navbarHeight`), own scroll when taller than the screen.
5. **Phone:** a "Филтри (n)" button that stays visible while the product list is on screen; it opens the existing bottom drawer.
   It must not cover, or sit under, the chat and back-to-top buttons (bottom right).
6. **Active filters** show above the list as chips with an ✕, plus "clear all" (both sizes).
7. **Width and length for SPC and LVT** (and Dureco, if it helps). The data is in `specifications.dimensions`. The parquet ranges do not fit:
   LVT/SPC widths 145–253 mm, tiles 387–610 mm; lengths 665–2200 mm. Propose ranges that split the real data well.
8. **Country (origin)** stays only in parquet: everywhere else all products are German.

## Step 22 — Phone slider and small phone fixes

**Slider:** one shared part, CSS only (`overflow-x: auto`, `scroll-snap`, thin scrollbar), phone only (below `md`). From `md` up the layout stays as it is now.
The next card shows about 15% at the edge. Reachable by keyboard, `ul`/`li` semantics, no page-wide horizontal scroll. One item only → no slider, full width.

Use it in:
- Category info: the 6 icon features (`CategoryInfoSections.tsx`, `FeatureIconCard`).
- Product page: "Certificates & technologies" (`CertificatesBlock.tsx`), one slider per group.
- `/certificates`: layer points under the floor picture (`FloorStructures.section.tsx`), the 3 technology intro cards,
  and the certificate and technology cards in each group (`CertificateItemCard`). Phone page is 25,500 px (30 screens) today.
  On phones these cards show the short text and a "Прочети още" / "Read more" button that opens the long text (founder, 2026-12-23). Desktop: full text, no button.

**Not** in: type cards on category pages, home page icon cards, product list, home group blocks, FAQ (founder).

Phone fixes:
- **Product card text** (`ProductCard.tsx`, `ProductInfoRow.tsx`): the info labels are centred, the rest is left. Everything left, fewer rows:
  name / `Рустик естетика и чар · Масив` / `1900 × 190 × 19 мм` / price. Drop the category word ("Паркети"): the page already says it.
  Check where cards show mixed categories before dropping it there. Desktop card stays as it is.
- **Spec tables on phones** (`ProductSpecs`): label and value touch ("Гаранция20 years", "ФорматиДълги ламели"). Add a gap and a fair column split.
- **English words in BG spec tables:** "20 years", "10 years", "4-sided micro bevel". Show Bulgarian.
- **Icon features on desktop:** the titles in one row are not on one line, because the icons have different heights. Give the icon a fixed-height box.

## Proof

- `npx tsc --noEmit`, one build, one real browser run: BG + EN, 390 px and 346 px phone, 1440 px desktop.
- Pages: `/spc`, `/spc/plank`, `/parquet`, `/parquet/plank`, `/hybrid-wood`, one pattern page of it, `/wall-panels`, `/certificates`, one SPC product.
