# Imagery: EcoVibe Floors

> Sources: workfolder `strategy/visual-brand-identity.md`, `tools/platform/social-media-visual-specs.md`; website
> `lib/styles/pallete.ts`, `colors.ts`, `theme.ts`. Date: 2026-11-13. Exact colours, fonts and logo files also live in
> `brand/kit/brand.json` (settings). That file wins if it differs.

## Photo and image style
**Do**
- Real rooms: the floor as part of a full interior (furniture, walls, light). Not a product on white.
- Natural daylight. The post's palette (skill `visual-plays`) sets the colour temperature: warm is one option, not the rule. Soft lifted shadows, natural mid-tones.
- Close-ups of grain, knots, brushed texture. They show the material.
- Calm, uncluttered spaces. People are optional and natural (a hand, feet, a child playing), never stock-model posing.
- Match the product: oak tones and plank width as in the product file (wide planks look wide, herringbone is herringbone).

**Don't**
- Cold or blue light, harsh flash, over-saturated colours.
- Generic stock look, sterile white showrooms (an empty, shop-like room; a lived-in white room is fine), busy backgrounds.
- Water splashing on Hywood or wood in a shower: it overclaims (see `rules.md`).
- Fake logos, other brands' logos, visible prices or text from catalogues.
- **Long text in images.** At most 3 words, or none. Put text in the post or the slide template.

## Shots allowed (read by the skill `visual-plays`)
Shots allowed: room-one-point, corner-view, floor-level, grain-close-up, where-rooms-meet, in-use, hands-with-samples, calm-wall
The app offers three of these for each image job. Remove a name to stop offering it.

## Palettes allowed (read by the skill `visual-plays`)
Palettes allowed: nordic-white, soft-grey, warm-evening, sage-accent, mauve-accent, stone-concrete, classic-sofia-apartment
The app offers up to three of these for each image job. Claude picks ONE for the whole post. The floor keeps its real colour and finish in every palette. Remove a name to stop offering it.

## Product images (read by the blog image skill)
Product images: ai-room

Decided 2026-11-19 after the Codex test (docs/20 section 7): for a blog post, Codex may put the real floor of a product photo into a new
room (`ai-room`), under the truth rule below and with a per-image check. When the check cannot confirm the floor, the real photo is used.
The other value is `real-photo-only` (no Codex edit of product photos). **A general scene** (a blog topic with no product) keeps any floor
neutral or out of view, so a reader never takes it for a product we sell.

## Truth rule: what never changes in a product photo
A floor in an image must stay the real floor. Never change its **colour, grain, plank size or pattern** (herringbone stays
herringbone, wide planks stay wide). Do not show a floor that is not in `products/`. Allowed: a new room around the floor,
a crop, light, a short text overlay. Every image keeps a note: based on SKU, photo, AI-edited yes or no.

## Brand colours (exact hex from the website)
| Role | Name | Hex | Use in images |
|---|---|---|---|
| primary | Dusty Mauve | `#8d6d7f` (light `#b29ba8`, dark `#4d3d46`, 700 `#5c4853`) | overlays, CTA badge, headline on light |
| secondary | Sage Green | `#87b3a9` (light `#a3c4bc`, dark `#698881`) | educational accents, tags |
| accent (social only) | Champagne Gold | `#b3a987` | only on black backgrounds, premium moments |
| text | Charcoal | `#38363f` (secondary `#8a898f`) | text on light |
| background | Off-white / white | `#FAFAFA` / `#FFFFFF` | educational slides |

- **Carousel slides:** mauve overlays and off-white slide backgrounds do not apply. The brand colour goes in the text, the photo fills the slide, and the app's dark or light gradient sits behind the text (always on a real product photo; it may be off only where a generated image is already calm; see "A real photo on a carousel slide" in `post-image`).
- Hero overlay: mauve 700 at 80% (`rgba(92, 72, 83, 0.8)`) with white text.
- Black + gold only for launches or premium moments: black `#000000`, gold headline `#b3a987`, mauve or sage accent.
- No bright or neon colours. No colours outside this list.

## Fonts
- **Montserrat:** headlines on graphics, weight 400-500 (light reads elegant).
- **Zen Kaku Gothic New:** body and captions, weight 400.
- **Caveat:** handwritten accent only (the "EcoVibe Floors" wordmark); not for body text.
- All three support Cyrillic.

## Look of graphics
Flat (no shadows), sharp corners (no rounded pill buttons), plenty of space, left-aligned text, min. 24 px text,
keep key content inside the middle 85% of the image.

## Logo
EV monogram, mauve, PNG (website `public/images/logos/logo-new-c.png`). No SVG, no white version yet (open question).
Feed: small, bottom-right. Blog images: no logo needed.

## Default sizes
Facebook 1080x1080, Instagram feed 1080x1350, carousel 1080x1080 (or all 1080x1350), blog hero 1200x630.
