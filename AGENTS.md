# Arctic AI design system: start here

You are making something for **Arctic AI Association ry** (Arctic AI, arcai.fi): the independent, non-profit association that is building the AI network of Northern Finland. It brings the region's companies, practitioners, research and public sector together so that AI moves from talk into use. Its home is Oulu, and its main language is Finnish. This package holds everything you need to make marketing, social media, print and animated material that looks like Arctic AI. Read this page first. It is enough for most jobs; the `guidelines/` files go deeper.

Version 1.1, 22 November 2026.

## The look in one paragraph

A **white** page. **Navy** type. One huge, wide, uppercase title that ends in a green **check-mark** instead of a full stop. Sharp **facets** (gradient triangles in navy, blue, teal and flare green, like the logo) break in from the top-right and bottom-right corners, or flat **bands** (a navy band and a green band with a slanted end) carry the message. Few words, large type, lots of white. Online, soft **aurora veils** drift slowly behind the content, and everything sharp snaps into place.

## Hard rules

1. **Use the files, never redraw.** Logo, check-mark, arrow and facets come from `assets/`. Do not regenerate, trace, restyle or "improve" them, and never let an image model draw the logo or any text.
2. **Five colours, nothing else.** Navy `#013047`, Blue `#06547F`, Teal `#17B588`, Flare green `#1EFD6E`, White `#FEFEFE`. No black, no grey, no purple, no new accents.
3. **White ground.** Backgrounds are white. Navy and green appear as bands, never as a full-page fill. The aurora is always drawn **on white**: never a night sky, never a dark background, never a photo of northern lights.
4. **Two typefaces.** Titles: Archivo, weight 900, width 125%, uppercase. Everything else: Familjen Grotesk, 400–700. No third font. Not "Archivo Black" (a different family).
5. **Text colours.** Navy on white. Blue for sub-headings, links and URLs. White on navy. Navy on green. Flare green and teal are never text on white.
6. **Sharp, not soft.** Corners are square. No rounded cards, pills, drop shadows, glows, outlines-only triangle patterns, or 3D effects. The only soft thing in the brand is the aurora.
7. **One button, and only where it can be clicked.** Web pages, email, apps: a navy block with the gradient line along its bottom edge; on hover the line rises and floods it green (`components/buttons.css`). Never draw a button in print, in a social image or in a video; those use the green band or a plain call to action. Do not design other buttons.
8. **One check-mark ends the title.** Its lower tip sits on the baseline. Check-marks are also the list bullets. Never use an emoji or a font glyph in its place.
9. **Up and to the right.** Facets, the check-mark and motion all point from lower-left to upper-right (about 40° above horizontal).
10. **Few words.** One title (2–3 lines), one or two sentences, at most five short bullets per list, one call to action.
11. **Our own voice, Finnish first.** Plain, concrete, peer to peer, a little dry. No hype, no sales talk, nothing that has not been confirmed. Text is Finnish by default with English as a separate version; never both in one layout (`guidelines/01-brand-core.md`).
12. **Do not invent a new look.** If the brief does not fit the two looks below, propose a small sketch first and say what you changed.

## What are you making?

| Job | Start from | Read |
|---|---|---|
| Social post (square, portrait, landscape) | `templates/still/social-*.html` | `guidelines/06-still-media.md` |
| Story, Reel cover, vertical image | `templates/still/social-story-1080x1920.html` | `guidelines/06-still-media.md` |
| A4 poster, flyer, handout | `templates/still/print-a4-facets.html`, `templates/still/print-a4-bands.html` (the two approved layouts) | `guidelines/06-still-media.md` |
| Letter, minutes, report, invoice, press release | `templates/still/print-a4-document.html` | `guidelines/06-still-media.md` |
| Post or leaflet built around a photo | `templates/still/social-photo-1080x1350.html` | `guidelines/06-still-media.md` |
| Animated post, story, screen loop, video opener | `templates/motion/*.html` | `guidelines/07-motion.md` |
| Web page or web component | `tokens/tokens.css`, `components/arcai.css`, `components/buttons.css`, `components/aurora.js` | `guidelines/04-typography.md`, `guidelines/07-motion.md`, `guidelines/08-buttons.md` |
| Slides | Landscape rules in `06`, same type and colours | `guidelines/06-still-media.md` |
| Image for an AI image or video generator | Background art only; text and logo are added afterwards | `guidelines/09-working-with-ai-tools.md` |
| Copy (captions, headlines, posts, emails) | The description, headlines and calls to action in `guidelines/01-brand-core.md` | `guidelines/01-brand-core.md` |

Every template is plain HTML and CSS, with the text in Finnish and English (Finnish shows by default; `--lang en` or `?lang=en` gives English). Change the words, keep the positions, then render:

```
node tools/render-still.mjs templates/still/social-square-1080.html --out post.png
node tools/render-still.mjs templates/still/social-square-1080.html --lang en --out post-en.png
node tools/render-still.mjs templates/still/print-a4-bands.html --out sheet.pdf
node tools/render-video.mjs templates/motion/story-1080x1920.html --out story.mp4
```

The tools need Node 22+ and Chrome, Chromium or Edge; video also needs ffmpeg. No `npm install`.

## The two looks

| | Facets look | Bands look |
|---|---|---|
| Reference | `templates/still/print-a4-facets.png` | `templates/still/print-a4-bands.png` |
| Graphic device | Facet clusters in the top-right and bottom-right corners | Navy band with ticked boxes, green call-to-action band with a slanted end |
| Feels | Energetic, the aurora itself | Calm, clear, direct |
| Use for | Calls to action, announcements, covers | Explaining who we are, lists, anything read from far away |

Use **one look per piece**. When two pieces sit side by side (two posters, a carousel), use one of each rather than repeating the same device.

**Quiet pieces** (documents, and anything built around a photo) use neither look. They carry the brand with the logo, the type and the **gradient line**: a thin blue → teal → flare line on the top edge of the document's content or of the photo, full width, one per page (`guidelines/05-graphic-elements.md`). Never add the gradient line to a piece that has facets or bands, and never use it as a divider.

## File map

```
AGENTS.md                  this page
design-system.full.md      every guideline in one file, to paste or attach to a prompt
guidelines/                01 brand core · 02 logo · 03 colour · 04 typography · 05 graphic elements
                           06 still media · 07 motion · 08 buttons · 09 working with AI tools · 10 checklist
tokens/                    tokens.json · tokens.css · tailwind-theme.css
assets/logo/               the logo: 4 versions as SVG, PNG in png/ · symbol only
assets/elements/           check-marks, arrow, gradient line, QR placeholder
assets/facets/             the approved facet clusters (SVG)
assets/aurora/             still frames of the aurora veils (PNG, transparent)
components/                arcai.css (layout blocks) · buttons.css (the button) · aurora.js (the veils) · motion.js (timeline + signature moves)
                           lang.js (Finnish / English switch)
templates/still/           the 2 approved A4 layouts, an A4 document, 5 social formats; Finnish + English; PNG previews
                           campaign-examples/ holds the volunteer-fair originals (layout reference, not a copy source)
templates/motion/          3 animated formats
tools/                     render-still.mjs · render-video.mjs
examples/                  rendered sample videos
```

## Before you hand anything over

Run through `guidelines/10-checklist.md`. The six checks that catch most mistakes:

1. Is the logo the original file, unstretched, on white (or the negative version on navy)?
2. Is every colour one of the five?
3. Is the title in Archivo 900 at width 125%, uppercase, ending in the check-mark?
4. Is anything rounded, shadowed, glowing or dark-skied? Remove it.
5. Can you read the whole message in three seconds?
6. Does the text sound like a capable colleague from Oulu, and is every fact in it confirmed?
