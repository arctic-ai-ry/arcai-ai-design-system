# 06 · Still media: print and social images

Start from a template in `templates/still/`. Each is a plain HTML file with a PNG preview beside it. Change the words, keep the positions, render with `tools/render-still.mjs`.

## Templates

| Template | Size | Look | Status |
|---|---|---|---|
| `print-a4-facets.html` | A4 portrait, 210 × 297 mm | Facets | **Approved layout**, association content |
| `print-a4-bands.html` | A4 portrait, 210 × 297 mm | Bands | **Approved layout**, association content |
| `social-square-1080.html` | 1080 × 1080 px | Facets | Derived from the A4 layouts |
| `social-portrait-1080x1350.html` | 1080 × 1350 px (4:5) | Bands | Derived |
| `social-story-1080x1920.html` | 1080 × 1920 px (9:16) | Facets | Derived |
| `social-landscape-1200x630.html` | 1200 × 630 px (1.91:1) | Bands | Derived |
| `social-photo-1080x1350.html` | 1080 × 1350 px (4:5) | Photo with the gradient line | Derived |
| `print-a4-document.html` | A4 portrait, two pages | Document with the gradient line | Derived |

**Two languages.** Every template carries its text in Finnish and in English, side by side in the HTML (`<span lang="fi">`, `<span lang="en">`). Finnish shows by default. For English add `?lang=en` to the address or `--lang en` to the render command. Previews: `name.png` is Finnish, `name.en.png` is English. A finished piece is always in one language.

**The two A4 layouts** are the reference for every proportion in this system. When a rule here and an A4 layout disagree, the layout wins. They were first made for the 2026 volunteer fair; those originals are kept unchanged in `templates/still/campaign-examples/` as a layout reference and as an example of a campaign. Their wording is the campaign's own: do not reuse it. The generator scripts for the originals (`build.mjs`) are in the association's `volunteer_recruitment_A4_pamphlets/` folder.

## Formats

| Use | Size | Template to adapt |
|---|---|---|
| Instagram / Facebook / LinkedIn feed, square | 1080 × 1080 | square |
| Instagram / LinkedIn feed, portrait (most screen space) | 1080 × 1350 | portrait |
| Carousel slide | 1080 × 1350, same margins on every slide | portrait |
| Story, Reel cover, TikTok, Shorts cover | 1080 × 1920 | story |
| Link preview (Open Graph), LinkedIn link post, X | 1200 × 630 | landscape |
| Facebook / LinkedIn event cover | 1920 × 1005 / 1600 × 900 | landscape |
| Slide (16:9) | 1920 × 1080 | landscape |
| Post built around a photo | 1080 × 1350 | photo |
| Poster, info sheet | A4 (also A3 at 141%) | A4 |
| Letter, minutes, report, invoice, press release | A4 | document |
| Flyer, handout | A5, A6 (A4 at 71% / 50%: remove content, do not shrink type below 4u) | A4 |

Other sizes: pick the template with the nearest proportions and keep the rules below.

## The layout

Everything is left-aligned on one margin. The right side belongs to graphics and white space.

```
┌───────────────────────────────┐
│ m  LOGO              ◢◣ facets│   m = margin = 6.7u (14 mm on A4)
│                       ◥◤      │   logo: 27.6u wide, top at 5.2u
│    TITLE LINE                 │   title: 11u, starts 2X below the logo
│    TITLE✓                     │
│                               │
│    Lead sentence, one or      │   lead: 4.5u, at most two lines
│    two lines.                 │
│                               │
│    Heading          Heading   │   lists: heading 4.9u, bullets 4u
│    ✓ item           ✓ item    │   or: a navy band with ticked boxes
│    ✓ item           ✓ item    │
│                               │
│    CALL TO           ┌─────┐ ◢│   call to action bottom-left, 7.4–8.4u
│    ACTION            │ QR  │◢█│   QR tile / facets bottom-right
│    arcai.fi          └─────┘██│   link 4.2u, blue
└───────────────────────────────┘
```

**u = 1% of the canvas width** (portrait, square). **Landscape: u = 0.75% of the width.** Set `--w` and `--h` on `.arcai-canvas` and the CSS computes `--u`.

| Measure | Value | On A4 | On 1080 px |
|---|---|---|---|
| Side margin | 6.7u | 14 mm | 72 px |
| Logo width | 27.6u | 58 mm | 298 px |
| Logo top | 5.2u | 11 mm | 56 px |
| Title size | 11u | 66 pt | 119 px |
| Gap logo → title | 2X (X = wordmark letter height) | 9–10 mm | 50 px |
| Gap title → lead | about 2.5u | 5 mm | 27 px |
| Navy band height | 25–30% of the canvas height | 86 mm | — |
| Green band height | 17–19u | 40 mm | 190–205 px |
| Smallest text | 4u | 24 pt | 43 px |

Reading order top to bottom: **logo → title → one sentence → proof (list) → action**. Remove a level before you shrink anything.

## How much text

| Element | Limit |
|---|---|
| Title | 2–4 words, 1–3 lines. Finnish: often two long words |
| Lead | 1–2 sentences, at most 16 words |
| List | 3–5 lines per list, 2–4 words per line, at most two lists |
| Band list | 3 lines, 2–3 words each |
| Call to action | 2–3 words |
| Link | `arcai.fi`, or one short phrase containing it |

A dense version with label rows, sub-lists and small text was rejected. If the content does not fit, propose shorter text; do not draw it smaller.

## Social images

- **Safe zones for 9:16:** keep logo and text between y = 250 px and y = 1580 px. The apps cover the top and bottom with their own interface. Facets may run into those zones.
- **Feed crops:** the profile grid crops 4:5 posts to 3:4 or 1:1. Keep the title inside the central square.
- **No QR codes** on social images (people are already on their phone). Use the link in the caption or bio and write `arcai.fi` on the image.
- **No buttons** in print or in social images. A button is only for things that can be clicked. The action is the green band (bands look) or an Archivo call to action with the address below it (facets look).
- **Carousels:** slide 1 is the title slide (title + check-mark). Following slides keep the logo small in the top-left, one idea per slide, and alternate the two looks rather than repeating one. Last slide: the call to action.
- **Text in the image is not accessible.** Always write alt text that repeats the words in the image.
- Export PNG, sRGB, at the exact pixel size (or 2× for sharper results: `--scale 2`).

## Print

The association's own materials are printed on a home or office printer and cut by hand.

- **No bleed.** Keep logo and text at least **9 mm** from the paper edge. Graphics that touch the edge in the layout (facets, bands) will print with the printer's white border; that is accepted. Trim if a clean edge is needed.
- **Flare green prints duller** than on screen. Do not rely on it as a large flat area in print beyond the one call-to-action band.
- Avoid large solid fills beyond one navy band and one green band: they use ink and may show banding.
- Export PDF from the A4 templates: `node tools/render-still.mjs templates/still/print-a4-bands.html --out sheet.pdf`. Print at 100% ("actual size"), not "fit to page".
- For a print shop: add 3 mm bleed and extend bands and facets into it, convert with the CMYK values in `03-colour.md`, and embed or outline the fonts.
- The gradient line can be printed: on documents and on images, 1 mm high on A4 (`05-graphic-elements.md`). On a home or office printer keep it inside the margins; it cannot print at the very edge of the paper.
- Replace every placeholder (QR code, links) before printing, and test the QR code at printed size.

## Documents

Letters, minutes, reports, invoices, press releases. Template: `print-a4-document.html`. Documents use neither facets nor bands; the brand is carried by the logo, the type and the **gradient line**.

- A4, margins 20 mm. Everything left-aligned.
- Page 1: logo top-left (42 mm wide), then the gradient line across the full text width (1 mm high), then the content.
- Later pages: the line alone at the top of the text. No logo.
- Document title: Familjen Grotesk 700, 24 pt. Headings: 700, 14 pt, blue. Body: 400, 11 pt, line height 1.5, lines of about 75 characters at most.
- Lists use the check-mark bullet. Tables have thin navy rules and no filled cells.
- Archivo appears only on the cover of a longer report, as a title with the check-mark. Never as a heading inside the text.
- Footer: "Arctic AI Association ry, arcai.fi" on the left, the page number on the right, 9 pt.
- In Google Docs or Word: put `assets/logo/png/arctic-ai-logo.png` in the header and `assets/elements/gradient-line.png` under it, stretched to the text width and 1 mm high.

## Photos

Template: `social-photo-1080x1350.html`.

- Real people and real events, natural light. No stock imagery, no AI-generated people.
- The photo is a rectangle with square corners, placed on the white page like any other block. Text does not sit on top of it, and the logo goes on white, not on the photo.
- No colour overlays, duotones or filters.
- **The gradient line sits flush on the photo's top edge**, exactly as wide as the photo (`.arcai-image`). That is what makes a photo ours.
- A piece built around a photo uses no facets and no bands: photo, title with check-mark, one sentence, the address.
- One line per page. Several photos in a row share one line across the whole row.

## Slides

16:9, white background. Use the landscape proportions (u = 0.75% of the width).

- Title slide: logo top-left, Archivo title with check-mark, gradient line across the very top.
- Content slides: a Familjen Grotesk 600 heading in navy, body in 400, check-mark bullets, one idea per slide. Archivo is for the title slide and section openers only.
- No slide-template chrome: no footers on every slide, no page-number boxes, no decorative shapes.
