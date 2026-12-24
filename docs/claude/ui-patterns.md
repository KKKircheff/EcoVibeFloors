# UI patterns already on the site

Reuse these before you design anything new. A new visual pattern or a new look needs the founder's OK first
(propose 2 options in plain words, with a reference to the page where a similar pattern lives).

## Page structure
- **Bands:** every page is a stack of full-width `PageLayoutContainer` bands with alternating contrast backgrounds:
  `grey.50`, `white` / `background.paper`, `primary.main` (CTA band, light text), `info.800` (footer).
  Sections get their separation from the band colour, not from borders.
- **No outlined cards.** Cards sit on a contrasting band background or have their own fill; no `variant="outlined"`,
  no 1 px border boxes around content cards.
- **Page header:** breadcrumb + centred h1 + one-line intro (category pages), or a hero (`components/organisms/hero/*`,
  `HybridWoodHero`, `OakHero`).

## Home page (`app/[locale]/page.tsx`, `app/[locale]/home/`)
- **Zig-zag group blocks:** `components/organisms/grids/ImageTextGrid.tsx` — title, text, two buttons
  (`GrayActionButton` + `PrimaryActionButton`), 1 large + 2 small photos, alternating sides (`mirror`).
- **Feature image cards:** `HomeFeatures.section.tsx` → `components/organisms/cards/FeatureImageCard.tsx`.
- **Quotes:** `Quotes.section.tsx` → `components/atoms/typography/Quote`.
- **FAQ: two-column accordion** (`components/organisms/faq/FaqAccordionGrid.tsx`, props `items`, `idPrefix`, `jsonLd`;
  used by `HomeFAQ.section.tsx` and `CategoryInfoSections`; only the first grid on a page emits JSON-LD): MUI `Grid` 2 columns, filled `primary.500` question bars,
  white answer panel with a light `primary.100` edge, first item open, FAQPage JSON-LD. Spacing comes from the Grid gap,
  so opening an item never removes the space above it. This is THE FAQ look for every page.

## Category landing pages
- **Type cards (2 columns, hover photo):** `ProductCollectionGrid` + `ProductCollectionCard`.
- **Collection cards:** `CollectionCardsGrid` + `CollectionCard` (`/collections`).
- **Icon style (everywhere):** big thin-line icons in the brand colour (`primary.main`), NO circle or background behind them,
  centred above a Caveat heading (`info.500`) and centred grey `subtitle2` text (see `HomeFeatures`, `FeatureIconCard`).
- **Icon line weight (one rule):** every line icon is drawn with a visual stroke of `size / 28` px, so **2 px at 56 px**
  (the thin, even look of the home PNG icons). Default size 72, about 2.6 px stroke, to match the visible size of the home icons (`LINE_ICON_SIZE` in `lib/styles/iconStroke.ts`).
  Tabler icons (`react-icons/tb`) get `strokeWidth={TABLER_STROKE}`. Our own SVG atoms (`components/atoms/icons/*`) use
  `vectorEffect="non-scaling-stroke"` and `lineStrokePx(size)`, so the viewBox size no longer changes the line.
  No filled icons (no `GoShieldCheck`, `SlLayers`). Icons come from `categoryIcon()` / `certificateIcon()`. Proof sheet:
  `npx tsx tmp/scripts/icon-contact-sheet.tsx` → `tmp/design/icons/contact-sheet.html`.
- **Icon feature cards:** `components/organisms/cards/FeatureIconCard.tsx` in a 3-per-row grid (Hywood features).
- **Phone slider:** `components/atoms/layout/PhoneSlider.tsx` — swipe row below `md`, plain grid from `md`. One card = full row width,
  snaps in the centre (`scroll-snap-stop: always`), so first, middle and last card all stop centred. The cards stay server HTML.
  One item = no slider, no bar. Used for: category info icon features, certificates block on product pages, and on `/certificates` the
  technology intro cards and group cards. **Not** for type cards, home icon cards, product lists, home group blocks, FAQ.
  `#anchor` links scroll the slider sideways by themselves.
- **Scroll bar:** `components/atoms/layout/ScrollBarRow.tsx` (client) — a scrolling row with our own bar under it: grey track, `primary.main` thumb, 8 px line in a 24 px touch area
  (tap the track or drag the thumb; vertical swipes still scroll the page). Needed because iOS Safari shows no native bar. The native bar is hidden, the bar is `aria-hidden`,
  the row takes focus (`tabIndex 0`, arrow keys). Hidden but space kept when nothing overflows (no layout jump). Used by `PhoneSlider` (phone only),
  `ProductImageGallery` thumbnails (also desktop, when they overflow) and `TreatmentSwatchGallery` (phone only). Never style `::-webkit-scrollbar` for a new row: use this part.
- **Specs table:** `components/organisms/product-sections/ProductSpecs.tsx` (hides `N/A` rows). Supplier English values are translated at display time with
  `localizeSpecValue` (`lib/products/specValueText.ts`, keys `products.specValues.text.*`); Firestore is never changed.
- **Text sections:** `BlogTitle` + `BlogContent` atoms (Hywood Sustainability, Oak sections).
- **Info sections (shared):** `components/organisms/category-info/CategoryInfoSections.tsx` (data from `categoryInfo.<category>`).
- **CTA:** `MobileShowroomCta` (grey band) and the `primary.main` CTA bands (`HybridWoodCTA`, `OakCTA`).
- **All products + filters:** `components/organisms/filters/CategoryProducts` — the band right after the type cards (info texts, FAQ and showroom block come after it). Also used on every pattern page (`showTitle={false}`). 24 cards + "Show more", sticky filter column (md+), sticky phone button, active-filter chips.

## Product pages
- Gallery `ProductImageGallery` + zoom `ImageModal` (quality 90).
- Info chips under the name: `ProductInfoRow variant="chips"` (same look as the DIG finish chip).
- Certificates & technologies block: `components/organisms/certificates/CertificatesBlock.tsx`.
- **Variant buttons** ("also available as"): `ProductVariantPicker` → `VariantGroup` → `VariantButton` (square, `primary.main` outline, current one filled, real links). One title and one row, nothing else.
  Tab mode (`tab` on an option, `role="tablist"`, `layout="choice"`): same look, switches panels on the page (`/certificates` floor choice).
  Rules in `lib/products/variantOptions.ts`: LVT/SPC = other series in the same shape (install · mm); other categories = size or part. Never use plain link lists for variants.

## Articles
- Blog article layout: `components/organisms/article/ArticleHeader`, `components/molecules/media/HeroImage`,
  `components/layout/ArticleSidebarLayout`, `components/molecules/toc/TocCard` / `TocChipRow` (blog only).

## Certificates page (`/certificates`)
- Band page, not an article. Only real Ter Hürne media (logos, layer renders, chapter photos in
  `public/images/ter-hurne/`; the file map is `components/organisms/certificates/thMedia.ts`). No generated illustrations.
- Split hero (text + photo, two jump buttons), then a calm white **logo wall** of the 5 certificates (`CertLogoWall.section.tsx`,
  each logo jumps to its card; `space-between` on desktop, centred wrap on phone). Groups: photo beside stacked cards. Paragraphs use `leadSx` (max 960 px).
- Item cards `components/organisms/certificates/CertificateItemCard.tsx`: filled, **square corners** (`borderRadius.no`), no outline
  (white on grey band / `grey.50` on white band). Certificates show the official logo; technologies always show our primary-colour line icon (no brand badges as icons) and a render
  on a light plate. Which media belongs to which id: `certificateMedia.ts`. Short text, then the long paragraphs. Desktop: always visible.
  Phone: long text is hidden by CSS (still in the HTML) behind a "Прочети още / Read more" button (`components/molecules/disclosure/PhoneReadMore.tsx`).
- **Cards and images use 0 radius** (`borderRadius.no`), also hero/group photos and renders. Part and group headings have no lead paragraph.
- Link colours: "Official site" in normal text colour; internal links ("Find it at" categories) in primary.
- "How the floor is built": `FloorStructures.section.tsx`. All 8 product lines render on the server; `StructureTabs.tsx` (the only
  client part) only shows one. Choice = `VariantGroup` in tab mode (all names visible). Order: render with number points + plain `ol`
  of all layers (no slider), "At a glance" bullets (`properties`), even logo grid, note. Points and logos per line: `structureMedia.ts`.
- Logo: atom `components/atoms/media/LogoImage.tsx`, fixed height. Logos of mixed shapes in one grid or row: `balanced` (equal area, so wide logos do not look bigger).

## Images
- **Layer picture:** the last gallery image of Ter Hürne floors (`lib/products/layerImage.ts` picks it). Files in
  `public/images/ter-hurne/layers/` are built by `node utils/layer-images/make-layer-images.cjs`; run it after a change of the layer names.
- Main = close view, hover = room photo (`displayImages`). `sizes` = real rendered width.
- **Product photo sizes:** `next/image` picks a ready copy from Storage: 640, 1200 or the original (`lib/images/imageLoader.ts`).
  `quality` has no effect. New photos need `npm run images:light`.
- Ter Hürne photos only next to Ter Hürne products (partner agreement). DIG pages use DIG/own photos.
