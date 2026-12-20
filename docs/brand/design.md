# Slide design: the allowed fonts and colors

The app draws the text of every carousel slide on top of its image. Each slide may use only the fonts, weights and colors below.
Why: the photos change from slide to slide, so the type must stay the same, or the series looks random.
The lines in this file are read by the app. Keep the line shape:
`Headline: <font> (<weights>)` and `Body: <font> (<weights>)` (the default fonts), `Font: <font> (<weights>)` (one more font, optional),
`### <group>` for a group of colors, and one `- <name> #rrggbb` per color.
A font line may end with a size factor, for example `x1.2` (between 0.5 and 2). The app draws that font that much bigger at every size.
Why: some fonts have small letters, so at the same size they look smaller than the others. No factor means 1.
A name or a group may have a Bulgarian name after ` / `, for example `- Mauve light / Светъл мов #b5a0ac`. The Bulgarian editor shows it.

Headline: Montserrat (400, 500, 600, 700)
Body: Zen Kaku Gothic New (400, 500, 700)
Font: Caveat (400, 500, 600, 700) x1.2

Fonts: all three have Cyrillic. All are served by the app itself. A slide may pick Montserrat or Zen Kaku Gothic New for its headline and either of them for its body.
Caveat is a handwriting accent for a SHORT HEADLINE only (a few words, big size). Never use it for body text: the app refuses it there.
Use it on at most one or two slides of a set.
On a photo, weights 600-700 read best. Weight 400 is for a calm, light slide. Body text is drawn at weight 500 by the app.
Caveat has small letters. The app draws it 1.2 times bigger (the `x1.2` above), so a Caveat headline looks as big as a Montserrat one of the same size.
You do not change the size for that.

## Text sizes

Each slide has two sizes. `size` is the HEADLINE size: `s`, `m`, `l`, `xl` or `xxl`. Use `xxl` only for a short headline of 1 to 3 short words: it is a big accent, not for a sentence.
`bodySize` is the BODY size: `s`, `m`, `l` or `xl`. It is optional. Leave it out and the body follows the headline size (a `xxl` headline gets an `xl` body).
Set `bodySize` when a big headline should carry a calmer, smaller body. Body text is never smaller than 36 px, whatever you choose.

## Colors

### Neutrals / Неутрални

- White / Бяло #FFFFFF
- Charcoal / Графит #38363f

### Mauve / Мов

- Mauve light / Светъл мов #b5a0ac
- Dusty Mauve / Пепелив мов #8d6d7f
- Mauve dark / Тъмен мов #5c4753

### Sage / Шалфей

- Sage light / Светъл шалфей #b1cec7
- Sage / Шалфей #87b3a9
- Sage dark / Тъмен шалфей #58746e

Why these colors: white and charcoal are the two text colors (white on a dark slide, charcoal on a light slide). Mauve and sage are the brand
accents: use one for a short headline or a key word, not for a paragraph. A light shade reads on a dark photo, a dark shade on a light photo.
Contrast first: if the text is hard to read on the photo, use white or charcoal.
