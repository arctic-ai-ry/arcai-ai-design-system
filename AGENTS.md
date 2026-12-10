# Arctic AI design system: start here

You are making something for **Arctic AI Association ry** (Arctic AI, arcai.fi): an independent, non-profit association founded in Oulu in October 2026. Starting from Northern Finland, it helps the Nordics learn AI and use it responsibly, at work and in everyday life. It is an association for people, open to everyone. This package holds everything you need to make web pages, social media, store images, print, brochures, the media kit and animated material that looks and reads like Arctic AI. Read this page first. It is enough for most jobs; the `guidelines/` files go deeper.

Version 1.2, 5 December 2026. It carries the look and the wording of the website as rebuilt for its launch on 8 December 2026.

## The look in one paragraph

A **white** page. **Navy** type. One huge, wide, uppercase title that ends in a green **check-mark** instead of a full stop. In print, sharp **facets** (gradient triangles in navy, blue, teal and flare green, like the logo) break in from the top-right and bottom-right corners, or flat **bands** (a navy band and a green band with a slanted end) carry the message. On screens, soft **aurora veils** drift behind the page and the **gradient line** marks its top edge. A five-step **status label** says honestly how far along each activity is. Few words, large type, lots of white.

## Hard rules

1. **Use the files, never redraw.** Logo, check-mark, arrow, facets, status meters and backgrounds come from `assets/`. Do not regenerate, trace, restyle or "improve" them, and never let an image model draw the logo or any text.
2. **Five colours, nothing else.** Navy `#013047`, Blue `#06547F`, Teal `#17B588`, Flare green `#1EFD6E`, White `#FEFEFE`. No black, no grey, no purple, no new accents. Hairlines and quiet text are navy with opacity.
3. **White ground.** Backgrounds are white. Navy and green appear as bands. The aurora veils are drawn **on white**: never a night sky, never a photo of northern lights. The one dark ground is the **brochure cover background**, supplied as a file, for the cover and the closing page of a brochure or of presentation material only.
4. **Two typefaces.** Titles: Archivo, weight 900, width 125%, uppercase. Everything else: Familjen Grotesk, 400–700. No third font. Not "Archivo Black" (a different family).
5. **Text colours.** Navy on white. Blue for links and addresses, and for sub-headings in print. White on navy. Navy on green. Flare green and teal are never text on white.
6. **Sharp, not soft.** Corners are square. No rounded cards, pills, drop shadows, glows, outlines-only triangle patterns, or 3D effects. The only soft thing in the brand is the aurora.
7. **One button, and only where it can be clicked.** Web pages, email, apps: a navy block with the gradient line along its bottom edge; on hover a green flood sweeps in from the left (`components/buttons.css`). A second action is an arrow link. Never draw a button in print, in a social image or in a video. Do not design other buttons.
8. **One check-mark ends the title.** Its lower tip sits on the baseline. Check-marks are also the list bullets, and one sits on the corner of a confirmed date. Never use an emoji or a font glyph in its place.
9. **Up and to the right.** Facets, the check-mark, the veils and motion all rise from lower-left to upper-right.
10. **Few words.** One title (2–3 lines), one or two sentences, at most five short bullets per list, one call to action.
11. **The website's words.** Names, descriptions, calls to action and facts are those of arcai.fi, collected in `guidelines/01-brand-core.md`. Warm, plain, concrete; no hype; nothing that is not confirmed. Nothing from material older than the December 2026 website: no "from talk to production", no "ecosystem" (it is the Arctic AI Alliance).
12. **Honest status.** An activity that is not simply running carries its status label, with the word written out: Running, Starting, In preparation, Planned, Blueprint (Käynnissä, Alkamassa, Valmisteilla, Suunnitteilla, Luonnos). Plans are told as plans.
13. **Two languages, apart.** Finnish and English are separate versions; never both in one layout. The one exception is the social post: a Finnish title with one English line under it.
14. **Do not invent a new look.** If the brief does not fit what is here, propose a small sketch first and say what you changed.

## What are you making?

| Job | Start from | Read |
|---|---|---|
| LinkedIn or Facebook picture made of words | `templates/still/social-post.html`, or the bare base in `assets/social/post-base-*.png` | `guidelines/12-social-media.md` |
| LinkedIn or Facebook picture that is a photograph | `templates/still/social-overlay.html`, or `assets/social/overlay-*.png` | `guidelines/12-social-media.md` |
| Banner across the top of a LinkedIn profile or of the association's LinkedIn page | The ready-made `assets/social/linkedin-banner-*.png`; `templates/still/linkedin-banner.html` | `guidelines/12-social-media.md` |
| Product image or banner for the Holvi store | `templates/still/holvi-product-1200.html`, `templates/still/holvi-banner-3840x700.html` | `guidelines/13-holvi-store.md` |
| Web page or web component | `tokens/tokens.css`, `components/web.css`, `components/arcai.css`, `components/buttons.css`, `components/aurora.js` | `guidelines/11-web-pages.md`, `guidelines/08-buttons.md` |
| Status label | `.arcai-status` in `components/arcai.css`, `assets/elements/status-*.svg` | `guidelines/05-graphic-elements.md` |
| The media kit, updated | `templates/media-kit/media-kit.html` (Finnish and English in one file), `templates/media-kit/alliance-picture.html` | `guidelines/14-media-kit.md` |
| Brochure, presentation | `templates/still/print-a4-brochure-cover.html` for the cover and closing page, white pages between | `guidelines/06-still-media.md` |
| A4 poster, flyer, handout | `templates/still/print-a4-facets.html`, `templates/still/print-a4-bands.html` (the two approved layouts) | `guidelines/06-still-media.md` |
| Letter, minutes, report, invoice, press release | `templates/still/print-a4-document.html` | `guidelines/06-still-media.md` |
| Story, Reel cover, vertical image | `templates/still/social-story-1080x1920.html` | `guidelines/06-still-media.md` |
| Animated post, story, screen loop, video opener | `templates/motion/*.html` | `guidelines/07-motion.md` |
| Slides | Landscape rules in `06`, same type and colours | `guidelines/06-still-media.md` |
| Image for an AI image or video generator | Background art only; text and logo are added afterwards | `guidelines/09-working-with-ai-tools.md` |
| Copy (captions, headlines, posts, emails, product descriptions) | The descriptions, names, headlines and calls to action in `guidelines/01-brand-core.md`, and the facts on arcai.fi | `guidelines/01-brand-core.md` |

**Three jobs come back again and again, and each has a numbered path from "I need a new one" to "it is in use":** a social post (`guidelines/12-social-media.md`), a product image for the Holvi store (`guidelines/13-holvi-store.md`) and an updated media kit (`guidelines/14-media-kit.md`). Follow the steps in order, so that everyone's material comes out the same.

Every template is plain HTML and CSS. Change the words, keep the positions, then render:

```
node tools/render-still.mjs "templates/still/social-post.html?title=Tule|mukaan&sub=Join us · arcai.fi" --scale 2 --out post.png
node tools/render-still.mjs "templates/still/social-overlay.html?photo=my-photo.jpg" --out photo-post.png
node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Henkilöjäsen&sub=2026–2027" --out holvi-tuotekuva-henkilojasen.png
node tools/render-still.mjs templates/media-kit/media-kit.html --lang en --out "Arctic AI Association ry – media kit 2026-12 EN.pdf"
node tools/render-still.mjs templates/still/print-a4-bands.html --lang en --out sheet.pdf
node tools/render-video.mjs templates/motion/story-1080x1920.html --out story.mp4
```

The print and story templates carry Finnish and English side by side (Finnish shows by default; `--lang en` or `?lang=en` gives English). The tools need Node 22+ and Chrome, Chromium or Edge; video also needs ffmpeg. No `npm install`.

## The looks

| | Facets look | Bands look | Social style | Web |
|---|---|---|---|---|
| Reference | `templates/still/print-a4-facets.png` | `templates/still/print-a4-bands.png` | `examples/social/social-post-1080x1350.png` | arcai.fi |
| Graphic device | Facet clusters in the top-right and bottom-right corners | Navy band with ticked boxes, green call-to-action band with a slanted end | The name band at the top, one veil and the logo at the foot | Gradient line on top, aurora behind the window, navy and green bands as sections |
| Use for | Posters and flyers: calls to action, announcements | Posters and handouts: who we are, lists, anything read from far away | LinkedIn and Facebook pictures | Pages and components |

Use **one look per piece**. When two printed pieces sit side by side, use one of each rather than repeating the same device.

**Quiet pieces** (documents, the store's product images, anything built around a photo on a page) use none of these devices. They carry the brand with the type and the **gradient line**: a thin blue → teal → flare line on the top edge of the document's content, of the photo or of the card (`guidelines/05-graphic-elements.md`). Never add the gradient line to a piece that has facets or bands, and never use it as a divider.

## File map

```
AGENTS.md                  this page
design-system.full.md      every guideline in one file, to paste or attach to a prompt
guidelines/                01 brand core · 02 logo · 03 colour · 04 typography · 05 graphic elements
                           06 still media · 07 motion · 08 buttons · 09 working with AI tools · 10 checklist
                           11 web pages · 12 social media · 13 Holvi store · 14 media kit
tokens/                    tokens.json · tokens.css · tailwind-theme.css
assets/logo/               the logo: 4 versions as SVG, PNG in png/ · symbol only
assets/elements/           check-marks, arrow, gradient line, status meters, QR placeholder
assets/facets/             the approved facet clusters (SVG)
assets/aurora/             still frames of the aurora veils (PNG, transparent)
assets/social/             the bare base of the social post, and the photo overlay (PNG, 3 sizes; overlay also 1200 × 1200)
                           the finished LinkedIn banner (PNG: profile, page)
assets/backgrounds/        the brochure cover background (PNG: A4, A4 landscape, 16:9)
components/                arcai.css (layout blocks, status label, date box, name band, cover) · web.css (web pages) · brochure.css (A4 brochure pages)
                           buttons.css (the button) · aurora.js (the veils) · social.js (social post, overlay, LinkedIn banner)
                           motion.js (timeline + signature moves) · lang.js (Finnish / English switch)
                           aurora-still.html · cover-still.html (one frame at any size)
templates/still/           social post · photo overlay · LinkedIn banner · Holvi product image and banner · brochure cover
                           the 2 approved A4 layouts · A4 document · 5 older social formats; PNG previews
                           campaign-examples/ holds the volunteer-fair originals (layout reference, not a copy source)
templates/media-kit/       the association's media kit (7 pages A4, Finnish and English) · the Arctic AI Alliance picture
                           alliance-net.js draws the Alliance graph for both; PNG previews
templates/motion/          3 animated formats
tools/                     render-still.mjs · render-video.mjs · build-bundle.mjs · build-status.mjs
examples/                  rendered samples: social, holvi, videos
```

## Before you hand anything over

Run through `guidelines/10-checklist.md`. The seven checks that catch most mistakes:

1. Is the logo the original file, unstretched, on white (or the negative version on navy)?
2. Is every colour one of the five?
3. Is the title in Archivo 900 at width 125%, uppercase, ending in the check-mark?
4. Is anything rounded, shadowed, glowing or night-skied? Remove it.
5. Can you read the whole message in three seconds, and the smallest text at the size it will be shown?
6. Is every fact, name and date as it stands on arcai.fi, and is every plan told as a plan?
7. Does it sound warm, plain and concrete, with no hype?
