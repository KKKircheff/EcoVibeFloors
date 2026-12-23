# AGENTS.md — rulebook for coding agents

Read by Claude Code (through `CLAUDE.md` → `@AGENTS.md`), Codex and other agents. One rulebook for all.

## Project Overview

EcoVibeFloors is a luxury flooring import platform helping Bulgarian homeowners discover premium Dutch and German flooring. The platform is bilingual (English/Bulgarian) and positions as exclusive importer of European quality for the Bulgarian market.

### Brand Partnerships
- **Ter Hürne (Germany)**: parquet, Dureco, SPC, LVT, wall panels, Divisio room divider, Hywood
- **Dutch Interior Group (DIG)**: oak parquet
- Floer was dropped (2026-12); its products live in the `products-archive` collection. Plan: `docs/replan-ter-hurne.md`

## Commands

### Development
- `npm run dev` — Start dev server with Turbopack (http://localhost:3000)
- `npm run build` — Build production application
- `npm start` — Start production server
- `npx tsc --noEmit` — Typecheck without emitting files

### Utilities
- `npm run seed:dry` — Preview what would be seeded to Firestore (no writes)
- `npm run seed` — Seed all product collections from TypeScript constants to Firestore
- `node utils/sort-products-by-sku.js [collection-name]` — Sort products by SKU after adding new products
- `node utils/polish-translations.js --namespace=X --dry-run` — Polish Bulgarian translations (Mistral AI)
- `node utils/polish-collection-translations.js --collection=X --dry-run` — Polish product translations
- `npx tsx utils/refine-and-translate-json.ts --collection=X --dry-run` — Production-grade translation with Zod validation

### Environment
- Copy `.env.local.example` to `.env.local` for Firebase credentials
- Add `MISTRAL_API_KEY` to `.env` for translation scripts

## Tech Stack
- **Next.js 16.5.3** / React 19 / App Router / TypeScript (strict)
- **next-intl 4.9.1** — i18n with `en`/`bg` locales, `app/[locale]/` routing
- **Material UI 7.3** + `@mui/material-nextjs 9.0` — custom luxury theme at `lib/theme.ts`
- **Firebase 12** (client) + **firebase-admin 13** (server/SSR) — Firestore, Storage, Auth
- **Middleware**: `proxy.ts` (renamed from `middleware.ts` in Next.js 16)

## File Structure
- `app/[locale]/` — all pages and layouts
- `app/[locale]/blog/` — public blog (listing + `[slug]` article pages)
- `app/[locale]/admin/(protected)/` — admin panel: products, blog CRUD
- `lib/` — Firebase, theme, shared utilities
- `i18n/` — routing and request configuration
- `messages/` — `en.json` and `bg.json` translation files
- `collections/` — TypeScript product source files + treatment JSON (seed source, not used at runtime)
- `docs/` — reference documentation (products, translation context, deployment)

## Component Architecture (Atomic Design)

Components follow a strict **Atoms → Molecules → Organisms** hierarchy:

- `components/atoms/` — Primitives: buttons, typography, icons, inputs, price displays, skeletons, SEO
- `components/atoms/blog/` — Blog-specific atoms: `BlogCardTitle`, `BlogMeta`, `BlogTag`, `BlogCategoryBadge`
- `components/molecules/` — Atom combos: nav items, hero button group, breadcrumb, footer groups, links, basket item
- `components/organisms/` — Complex UI: cards, grids, hero sections, product sections, navbar, footer, chat
- `components/admin/` — Admin-only components: `blog/` (form, table, markdown editor), `layout/`, `products/`
- `components/layout/` — Page-level wrappers: `PageLayoutContainer`
- `components/providers/` — Context providers

**Rules:**
- Never import upward (atoms must not import from molecules/organisms)
- `heroTextsbackground` and other shared style tokens live in `lib/styles/colors.ts`, not in components
- Page-scoped `.section.tsx` files in `app/[locale]/*/` stay there — they are not shared components
- Old paths under `components/ui/`, `components/icons/`, etc. are re-export shims — prefer new paths
- Barrel exports (`index.ts`) must be rendering-mode-segregated: never mix `server-only` and `'use client'` exports in the same barrel

## Reuse first (components)

Before writing UI, read `docs/claude/ui-patterns.md` and name the existing site pattern you reuse (home, Hywood, blog, category pages).
A new look or a new visual pattern needs the founder's OK first: propose it, do not build it.
Before writing UI, look in `components/` for a part that fits.
1. A part fits → use it. Never copy it or rebuild it with raw MUI.
2. A part almost fits → extend it with a prop. Do not fork it.
3. Nothing fits and it is a **generic pattern** (card, section, badge, button, list row, empty/loading state) → create a shared part in the right atomic folder, then use it.
4. Nothing fits and it is **specific to one page** → keep it page-local as `app/[locale]/<page>/(sections)/X.section.tsx`. Move it to `components/` when a second page needs it.

A plan for UI work lists the shared parts it reuses, the ones it extends and the new ones it creates.

## Server and client code

- Components are **server components by default**. Add `'use client'` only for state, effects, event handlers or browser APIs, and keep that part small (a button or a filter panel, not the whole page).
- Firestore, Storage, secrets and pricing run **only on the server** (`adminDb`, `lib/firebase-admin.ts`).
- Buying (net) prices live in `product-costs` and never reach a public page, a client component or a product doc. Client components get only what the screen shows (see `toCardProduct()` in `lib/products/filters.ts`).
- Next-only server modules start with `import 'server-only'`.

## UX rules (public site)

- Every async button (add to request list, send, save) shows a pending state at once and blocks double clicks.
- After it ends: a short success message, or a plain-words error that says what to do next. Never fail silently.
- Never use `window.alert`, `window.confirm` or `window.prompt`. Use an MUI `Dialog`.
- Lists and pages have loading (skeletons in the page's shape), empty and error states.
- Check EN and BG (BG text is longer: no cut-off labels) and a phone width.
- Product images: main = close view, hover = room photo (`displayImages`). Set `sizes` to the real rendered width. After an upload of new photos run `npm run images:light` (see `docs/claude/ui-patterns.md`, Images).

## Key Rules

- **Imports**: Always use `@/` alias. Exception: images from `public/` use relative paths from page directories
- **Server**: Never start the dev server — the user runs it. Never run `npm run build` while it runs (it breaks `.next`); use `npx tsc --noEmit`. Never run lint for testing. Use Playwright CLI for UI testing (see below)
- **Functions over classes**: Export standalone functions, not static utility classes
- **MUI Stack**: Use `Stack` instead of `Box display="flex"` for flexbox layouts
- **MUI Grid**: Import `Grid` from `@mui/material` (never `Grid2`); use `size={{ xs, md }}` prop syntax
- **MUI Buttons**: Never use `component={Link}` — use `PrimaryActionButton`/`HeroButton` with `useRouter` from `@/i18n/navigation`
- **Code comments**: Explain WHY (concepts, architecture), not WHAT (the code already shows that)
- **Server Actions**: Place in a route-co-located `actions.ts` (e.g. `app/[locale]/blog/actions.ts`). Always use `adminDb` (Admin SDK, `lib/firebase-admin.ts`) for Firestore writes — never the client SDK. Verify the `origin` header via `headers()` from `next/headers`. **Never trust the frontend** — always re-validate all inputs (type, format, length) server-side regardless of any client-side checks already in place.

## Reference Docs

Read these before working in the relevant area:

| Task | Reference |
|---|---|
| Writing pages/layouts or using next-intl | `docs/claude/nextjs-patterns.md` |
| Product data architecture (Firestore, seed, revalidation) | `docs/claude/firebase-products.md` |
| MUI components, comments, imports, coding style | `docs/claude/coding-standards.md` |
| Existing UI patterns to reuse (read before any UI work) | `docs/claude/ui-patterns.md` |
| Bulgarian translations (rules, tools, workflow) | `docs/claude/translation-system.md` |
| Translation terminology & market context | `docs/translation-context/` |
| Product specs and content | `docs/ter-hurne/`, `docs/DIG/` |
| Brand voice, copy, glossary, banned words | `docs/brand/`, `docs/copywriting/` |
| **Deploying the site** (read first, do not research again) | `docs/deployment/firebase-app-hosting-guide.md` |
| Firebase Storage, Admin SDK | `docs/deployment/` |

## Browser Testing — Playwright CLI

Playwright CLI is installed globally (`playwright` v1.59.1). Use it for all UI testing — do NOT use Playwright MCP.

```bash
playwright test                        # Run all tests
playwright test tests/foo.spec.ts      # Run specific file
playwright test --headed               # Visible browser
playwright test --ui                   # Interactive UI mode
playwright screenshot --browser chromium http://localhost:3000 shot.png
playwright codegen http://localhost:3000  # Record actions into test code
playwright show-report                 # Open last HTML report
```

Test files use `.spec.ts` extension and import from `@playwright/test`.

## Package Management

This project uses cutting-edge versions (Next.js 16, React 19, MUI v7). When unsure about API syntax for any of these, use web search or context7 MCP to check current documentation — avoid assuming older API patterns still apply. See `docs/claude/nextjs-patterns.md` for the full version table and known breaking changes.

## graphify

This project has a graphify knowledge graph at graphify-out/.

Rules:
- Before answering architecture or codebase questions, read graphify-out/GRAPH_REPORT.md for god nodes and community structure
- If graphify-out/wiki/index.md exists, navigate it instead of reading raw files
- For cross-module "how does X relate to Y" questions, prefer `graphify query "<question>"`, `graphify path "<A>" "<B>"`, or `graphify explain "<concept>"` over grep — these traverse the graph's EXTRACTED + INFERRED edges instead of scanning files
- After modifying code files in this session, run `graphify update .` to keep the graph current (AST-only, no API cost)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
