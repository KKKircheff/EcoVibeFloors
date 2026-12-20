# Blog data: EcoVibe Floors

> Sources: the old blog flow (workfolder `tools/writing/blog-post-structure-bg.md`, `scripts/blog-post-schema.js`,
> `.claude/skills/blog-post/references/*`), the website repo (`lib/types/blog.ts`, `lib/authors/authors.ts`), the
> earlier brand guide `blog-guide.md`, the audits of 2026-04. Date: 2026-11-17.
> This file holds **data**, not method. The method is in the general skills `blog-post`, `blog-research`,
> `language-version` and `post-image`. Hard rules stay in `rules.md`. Words to avoid stay in `voice.md` section 4.

## 1. Website and author
- Website: https://ecovibefloors.com. Blog posts: `/bg/blog/<slug>` and `/en/blog/<slug>`. Internal links in a post use
  the short form `/blog/<slug>`.
- Author of every blog post: **Ганчо Георгиев** (Gancho Georgiev), author slug `gancho-georgiev`. The author is set on the
  website. The agent never writes an author bio and never changes the author.
- Main language: Bulgarian. English follows as an adaptation of the Bulgarian post (skill `language-version`).

## 2. Post types and length
| Post type | Words |
|---|---|
| how-to | 1000-1500 |
| comparison | 1200-2000 |
| product guide | 800-1200 |
| term explainer | 700-1000 |
| design inspiration | 600-900 |

- A pillar post: at most about 2500 words.
- FAQ: cluster post 3-5 questions, pillar post 6-8. Answers 40-500 characters.
- Sections: 3-6 H2s.
- Posts per month: 2-4 (see `content-plan.md`).

## 3. Website fields (values the website accepts)
- `category`: `engineered-parquet`, `hybrid`, `spc-lvt`, `comparison`, `brand`.
- `postType`: `pillar`, `cluster`, `cross-pillar`, `brand`.
- `schemaType`: `Article` (default), `HowTo`, `FAQPage`.
- Source `type`: `product-doc`, `standard`, `article`, `research`.
- Slug: English, Latin letters and hyphens, under 60 characters, the same for Bulgarian and English.
- `heroImageAlt`: one sentence, 20-150 characters, in the language of the version.
- The website also stores the strategy id, the pillar and cluster links, dates and status. The app sets them, not the
  agent.

## 4. Keywords (Bulgarian)
инженерен паркет, трислоен паркет, паркет за подово отопление, хибридна настилка / Hywood, дъбов паркет, рибена кост,
масло или лак, как да изберем паркет.

## 5. Internal links
- Published posts (slug): `engineered-parquet-complete-buyers-guide-2026`, `how-to-choose-engineered-parquet`,
  `engineered-parquet-underfloor-heating`, `oil-vs-lacquer-oak-parquet`, `interior-flooring-trends-europe-2026`.
  (This list can be old. If `input/site-posts.md` exists, it wins.)
- Product pages: Hywood `/bg/hybrid-wood`. DIG oak `/bg/oak` and `/bg/oak/treatments`. Do not link `/bg/sample-basket`
  (samples by post are paused, `rules.md` rule 8).
- Never link to `/click-vinyl` or `/glue-down-vinyl`.
- Link to a post that is not published yet: put `{draft}` right after the link.
- Anchor text describes the target. Never "тук".

## 6. Calls to action (soft)
Examples from published posts, with the "free" claim taken out (it is not confirmed, see `brand.md` open question 10):
- "Имате въпроси? Свържете се с нас за консултация."
- "Искате да видите пода на живо? Мобилният ни шоурум идва при вас в София. Обадете се или ни пишете."
- "Не сте сигурни кой вариант е подходящ за вашия дом? Пишете ни."

Short ask for the ask pill of an offer-panel slide (at most 40 characters, one soft step; Kiril may change the wording). The app reads these two lines:
- Short ask (bg): "Мобилният ни шоурум идва при вас"
- Short ask (en): "Our mobile showroom comes to you"

Rules: a consultation or the mobile showroom (Sofia), never a fixed showroom, no samples by post (`rules.md` rule 8). No hard sell (rule 10). Contact details only as
in `rules.md` rule 15. The English version may change the contact way for readers abroad (email first, delivery area
in Bulgaria), with the same facts.

## 7. Pages to read in research
For product facts and structure. Read them. Do not copy text. Do not name companies other than our own brands in the post
(`rules.md` rule 5).
- Ter Hürne (manufacturer):
  - verified: `https://www.terhuerne.com/en/Products/floor/Parquet/` and
    `https://www.terhuerne.com/en/Products/floor/Parquet/Tailored-Collection/`
  - no English page exists for Naturholz or Hywood: use the general parquet page or leave the URL out.
  - never guess a URL pattern for this site. Check each page loads.
- Dutch Interior Group: https://dutchinteriorgroup.com/ (DIG products).
- Market reference for structure and gaps only: https://ekofloors.nl/
- Not allowed: Floer (`rules.md` rule 4).
- Open: **Kiril to add Bulgarian competitor and reference sites.** No source names them yet.

## 8. Rules that matter most for blog posts (pointers, not copies)
- Prices, stock, delivery times, showroom, competitors, Floer, Venowood: `rules.md` rules 1, 2, 4, 5, 8.
- Hywood wording: `rules.md` rule 6. Warranty wording: rule 13. FSC and eco: rule 7.
- Product facts only from `products/`. Anything else: `[VERIFY: ...]`.
- No intro that starts "В тази статия" or "Ще разгледаме". No Sources section in the body (rule 16).
- Words to avoid: `voice.md` section 4.
- Lessons from published posts and audits:
  - Keep "SPC" out of Ter Hürne claims.
  - Do not write "all collections are certified for underfloor heating". It is not in the product data.
  - Do not invite people to a fixed showroom. The mobile showroom (Sofia) is the ask.
  - Check that the image alt text names the product that is really in the image.
  - A comparison post: our section is not longer than 2 times the longest other section, and we are not first by default.
  - Honest "it depends" verdicts and concrete numbers (top layer in mm, 27 C for underfloor heating) are what works.

## 9. Hero image
- Size: 1200x630 (see `imagery.md`). Blog images need no logo.
- Product photo path pattern in the website storage: `products/{collection}/{subcollection}/{sku}/full/{image}.webp`.
- Take the first image of the first featured product, or ask for a real photo list in `brand/media/products.md` when it
  exists. The look: `imagery.md`.
