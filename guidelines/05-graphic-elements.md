# 05 · Graphic elements

Twelve elements make up everything Arctic AI draws. They are sharp-edged and coloured from the palette's gradients; the aurora is the one soft thing. Use the files; do not redraw them.

| Element | File | Still | Motion |
|---|---|---|---|
| Check-mark | `assets/elements/check-mark*.svg` | ✔ | ✔ strikes in |
| Facets | `assets/facets/*.svg` | ✔ | ✔ crystallise |
| Navy band | CSS `.arcai-band` | ✔ | ✔ wipes in |
| Call-to-action band + arrow | CSS `.arcai-cta-band`, `assets/elements/arrow*.svg` | ✔ | ✔ slides in, arrow nudges |
| QR tile | CSS `.arcai-qr` | ✔ print | — |
| Button | CSS `.arcai-btn` (`components/buttons.css`) | ✘ never | clickable screens only |
| Gradient line | CSS `.arcai-gradient-line`, `assets/elements/gradient-line.svg` and `.png` | ✔ documents and images | ✔ wipes across |
| Aurora veils | `components/aurora.js`, `assets/aurora/*.png` | screens only | ✔ drifts |
| Status label | CSS `.arcai-status`, `assets/elements/status-*.svg` | ✔ | appears with its text |
| Date box | CSS `.arcai-date` | ✔ | appears with its text |
| Name band | CSS `.arcai-nameband` | ✔ social pictures | — |
| Brochure cover background | CSS `.arcai-cover`, `assets/backgrounds/*.png` | ✔ covers only | — |

## Check-mark

Two gradient facets: a short arm (blue → teal) and a long arm (teal → flare green) that shoots up to the right. It means **done**: decided, working, in use. That is why it ends a title such as LIITY JÄSENEKSI.

| File | For |
|---|---|
| `check-mark.svg` | White backgrounds |
| `check-mark-on-navy.svg` | Navy backgrounds (short arm `#11946F` → teal; flare arrives earlier) |
| `check-mark-boxed.svg` | Ticked box, navy outline, on white |
| `check-mark-boxed-on-navy.svg` | Ticked box, white outline, on navy |

Four uses, and only these:

1. **Ending the title**, in place of a full stop. Width 0.86em, height 0.92em of the title size; lower tip on the baseline. One per piece.
2. **List bullets.** 0.78em wide, in front of each line of a list.
3. **Ticked boxes** in the large list on a navy band. The check-mark is bigger than its box and shoots out of the top-right corner: that overshoot is the point, do not shrink the mark to fit inside. The ticked box alone also marks a product image in the store (`13-holvi-store.md`).
4. **On the corner of a date box**, where it says the date is confirmed.

Do not: recolour it, flatten it to one colour, rotate or mirror it, use an emoji (✅ ✔️) or a font glyph instead, put it in a circle, or scatter it as decoration.

## Facets

The aurora drawn as sharp triangles, exactly like the logo's symbol. Each facet has a linear gradient along its longest edge, taken from the ramp navy → blue → teal → flare. Light and dark facets alternate, like a folded surface catching light.

**Use the approved clusters.** They were shaped by hand and approved; a newly generated mesh will not look the same.

| File | Pin to | Width on the canvas |
|---|---|---|
| `facets-top-right.svg` | Top-right corner | 46% (range 44–50%) |
| `facets-bottom-right.svg` | Bottom-right corner | 65% on A4; 54–66% on other formats |
| `facets-right-edge.svg` | Right edge, mid-height | 4.8% |
| `facets-a4-full.svg` | A4 portrait, edge to edge | 100% |

Rules:

- **Corners only.** Facets hang from the top edge and right edge, and rise from the bottom edge toward the right. The left side and the middle stay white.
- **Never under text or the logo.** Keep at least one margin's width of white between any facet and any letter. Text does not sit on facets.
- **Direction.** Shards point from lower-left to upper-right, about 40° above horizontal. Do not rotate or mirror a cluster: mirrored, it points the wrong way.
- **Scale and crop only.** No recolouring, no opacity, no blur, no outlines, no shadows.
- **Filled triangles only.** No outline-only triangles, wireframes or dotted meshes.
- The bottom-right cluster was drawn to carry the white QR tile. Without a tile its upper-left edge has a straight vertical cut; let the canvas edge or the layout hide it, or use only the top-right cluster.

If you truly need new facets (a format none of the clusters fit): triangles 3–4 times longer than wide, long axis at −40°, gradient along the longest edge spanning about half of the ramp, alternating light and dark, densest at the corner and breaking into separate shards toward the page. Then show it to a human before using it. The generator that made the approved mesh is `build.mjs` in the association's `volunteer_recruitment_A4_pamphlets/stand_A4_role_qr_template/` folder.

## Navy band

A flat band from edge to edge of the canvas, navy with a hint of blue in its lower-right corner (`linear-gradient(115deg, #013047 55%, #06547F 135%)`). It holds the large ticked-box list in white Familjen Grotesk 700.

- One band per piece, 25–30% of the height.
- Full width, square ends, no rounding, no shadow.
- Contents: a list of at most three or four short lines, or one sentence. Not the title, not the logo.
- On a web page the navy band is a whole section: a heading and text on one side, the ticked list on the other (`11-web-pages.md`). A list on navy is always the ticked list, never white boxes.

## Call-to-action band and arrow

A flare-green band that starts at the left edge and ends in a **slanted cut**: the bottom corner sits 0.425 × the band's height further left than the top corner. It holds the call to action in Archivo (navy) followed by the arrow.

- Gradient: `linear-gradient(90deg, #1EFD6E 35%, #17B588 125%)`.
- Width: about 95% of the canvas on portrait formats, 75–80% on landscape. It never touches the right edge.
- Sits directly under the navy band, or alone near the bottom.
- The arrow (`arrow.svg`) is 1.7em wide and 0.8em high, 0.3em after the last word, navy. Use `arrow-white.svg` on navy.
- One per piece. This is the only large area of flare green.
- On a web page the green band is the page's one highlight: a heading, a line or two and an arrow link instead of the Archivo call to action (`11-web-pages.md`).

## QR tile (print)

A white square with a navy outline, holding a QR code with navy modules.

- On A4: 47 mm square, 4.5 mm white padding inside (the quiet zone), 1 mm navy outline. In u: 22.4u square, 2.14u padding, 0.48u outline.
- Bottom-right, standing on the facet cluster, next to the call to action ("LIITY MUKAAN", "SCAN TO JOIN").
- `assets/elements/qr-placeholder.svg` is a placeholder that is visibly not a real code. Replace it before anything is printed. Test the real code with a phone at printed size.

## Button

A navy block with the gradient line along its bottom edge; on hover a green flood sweeps in from the left. **Buttons exist only where they can be clicked** (web pages, email, apps). They are never drawn in print, social images or video. Full specification: `08-buttons.md`.

## Gradient line

A thin horizontal line, blue → teal → flare. **It marks the top edge of something:** a screen, the content of a document, an image. It is the brand's mark on quiet pieces that have no facets and no bands.

| Use | How |
|---|---|
| **Screen** (website, slide, landscape video) | Across the very top edge, full width. 4 px on the web; about 0.45% of the width in video |
| **Document** (letter, minutes, report, invoice, press release) | Under the logo on page 1, exactly as wide as the text. On later pages: alone at the top of the text; the logo is not repeated |
| **Image** (a photo in a post, on a slide, in a leaflet) | Flush on the image's top edge, exactly as wide as the image |
| **Small printed pieces** (name badge, certificate, membership card) | Along the top edge of the piece |
| **Table**, only on a page that has no other line (a schedule, a price list) | On top of the table, in place of a filled header row |
| **Card** (a web card on hover; a product image in the store) | Along the top edge of the card |
| **Name band** of a social picture | Twice: on the top edge, and again under the name |
| **LinkedIn banner** | On the top edge, alone: the picture is too low for the name band |

Drawing it:

- **Direction:** always horizontal, blue on the left, flare green on the right. Never vertical, never reversed.
- **Width:** the full width of the thing it sits on (the text column, the image, the card). Never a short stub.
- **Thickness:** 4 px on web pages. In print: 1 mm on A4 and smaller, 1.5 mm on A3, 0.5% of the width on anything larger. On an image in a social layout: 0.5% of the canvas width.
- **Ground:** on white, or on the top edge of an image. Not on navy, where the blue end disappears; the one exception is under the large email address in a closing navy band of a web page.
- **One per page** in print and documents. A header line takes priority: images and tables further down that page go without their own. Several images in a row share one line across the whole row. (A web page has the line on its top edge and lets it answer the pointer on cards and rows: `11-web-pages.md`.)
- **Space:** in a document, leave twice the logo's clear space between the logo and the line, and about 9 mm between the line and the first text.

Files: CSS `.arcai-gradient-line` (add `.arcai-gradient-line--print` in print layouts) and `.arcai-image` for an image with the line on top; `assets/elements/gradient-line.svg`; `assets/elements/gradient-line.png` for tools that cannot place SVG or draw gradients (3640 × 20 px: exactly 1 mm high when placed 182 mm wide).

Templates: `templates/still/print-a4-document.html`, `templates/still/social-photo-1080x1350.html`.

Do not:

- Add it to a piece that already has facets or bands. Those carry enough colour. (The line laid across the facets flyer was tried and rejected.)
- Use it as a divider across the middle of a layout, between sections, or under individual headings or words.
- Put it at the very edge of the paper for a home or office printer: printers cannot print there. Keep it inside the margins. With a print shop and bleed, the very top edge is fine.
- Draw more than one on a page, stack several, or make it thicker to add colour.

Print note: the flare end prints a little duller than on screen. At this size that is fine.

## Aurora veils (screens and motion)

Three soft, blurred veils of green, teal and blue light that drift slowly on white. This is the animated background of arcai.fi and the brand's ambient motion. Full specification in `07-motion.md`; component in `components/aurora.js`.

- Always on white, always behind content, always soft. It is the one soft element in a sharp system.
- It belongs to screens. In print use facets or bands instead. A still frame of the veils (`assets/aurora/`) may be used as a quiet backdrop for a slide or a video poster frame.
- **In a social picture** one veil rises from the bottom edge into white, with the logo on that white: the foot of the social post and of the photo overlay (`12-social-media.md`). It appears once in a picture, at the foot, never repeated at the top. On the LinkedIn banner the same veil lies lower and flatter, and the logo of the profile size stands above it, beside the title.
- Do not combine veils and facets in one layout unless the facets are only the logo itself.

## Status label

A five-step meter and a word. It says honestly how far along an activity is, so that a plan is never read as a promise. Class `.arcai-status`; the meter alone as files `assets/elements/status-*.svg`.

| Level | English | Finnish | It means | Lit steps |
|---|---|---|---|---|
| 5 | **Running** | **Käynnissä** | You can take part now | ▰▰▰▰▰ |
| 4 | **Starting** | **Alkamassa** | About to begin | ▰▰▰▰▱ |
| 3 | **In preparation** | **Valmisteilla** | We are working on it | ▰▰▰▱▱ |
| 2 | **Planned** | **Suunnitteilla** | We intend to do it in 2027 | ▰▰▱▱▱ |
| 1 | **Blueprint** | **Luonnos** | An idea on paper, not decided yet | ▰▱▱▱▱ |

Drawing it:

- **The meter:** five slanted steps in a row, leaning 23° to the right. Each step is 7 wide and 12 high with a gap of 2, so the meter is 43 wide before it leans. Sized in em it follows its text: 2.87em wide and 0.8em high.
- **Colour:** the gradient line's colours run across the whole meter, blue on the left to flare on the right; a step shows the colour of its place. The steps that are off are navy at 14% (`#DBE1E4`).
- **On navy:** the lit steps run from teal to flare, and the steps that are off are white at 25% (`#406475`).
- **The word:** Familjen Grotesk 600, after the meter, 0.6em away, in the colour of the text around it. 0.9375rem on a web page; at least 4u in a picture. Beside a heading it takes the heading's size.
- The word is always written out. The meter never stands alone: on its own it means nothing to a reader, and colour alone is not a message.

```html
<span class="arcai-status" style="--v:4"><i aria-hidden="true"></i>Alkamassa</span>
```

Where it goes:

- Above the title of a card, a column or a page whose activity is not simply running.
- Once beside a heading, when it holds for everything under that heading.
- As a legend of all five where a page uses several of them. The five always appear in the order Running, Starting, In preparation, Planned, Blueprint.
- In documents, slides and pictures the same way, with the meter from the SVG files.

Do not: invent a sixth level or other words; recolour the steps; use the meter as a progress bar for anything else; show a percentage; use traffic-light colours.

In copy, the label decides the tense. Running and Starting are told as things that happen. In preparation, Planned and Blueprint are told as plans, with their conditions.

## Date box

An outlined navy square with the day in large figures and the month and year under it. The check-mark on its top-right corner says that the date is confirmed; leave it out until it is. Class `.arcai-date`.

| Variant | Class | Use |
|---|---|---|
| Regular | `.arcai-date` | In an event card: 4.5em square, 2 px navy outline, the day in Familjen Grotesk 700, the month and year in 500 |
| Large | `.arcai-date--big` | In the opening of the event's own page: 6em square |
| Wide | `.arcai-date--wide` | Where the stacked box could not be read, such as a store image: the whole date on one line ("27.1.2027") |

- The month is short and in the language of the piece: "Jan 2027", "tammi 2027".
- One date box per event. It stands to the left of the event's name, or above it.
- On navy and on the brochure cover the outline and the figures are white.

## Name band

The official name, "Arctic AI Association ry", between two gradient lines along the top edge of a social picture. The upper line is the line of arcai.fi; the same line closes the band under the name. Measures and use: `12-social-media.md`. Class `.arcai-nameband`.

- Only on social pictures made of words. Not on photographs, not in print, not on web pages (they have the header), not in the store's product images.
- The name is written in full, in Familjen Grotesk 600, navy, centred. Never the logo in its place: the logo stands at the foot of the same picture.

## Brochure cover background

The brand's one dark ground: deep navy with two soft veils of teal and flare green rising to the right. It is for **the cover and the closing page of a brochure or of presentation material**, and nowhere else. Class `.arcai-cover`; files `assets/backgrounds/brochure-cover-a4.png` (2480 × 3508), `brochure-cover-a4-landscape.png` and `brochure-cover-16x9.png` (3840 × 2160); any other size from `components/cover-still.html?w=…&h=…`. Colour values: `03-colour.md`.

- On it: the negative logo, white text, the on-navy check-mark. One short line may be flare green.
- The Archivo title is white and ends in `check-mark-on-navy.svg`.
- No facets, no bands, no gradient line and no aurora veils on it. It is already the aurora.
- Every page between the cover and the closing page is white.
- Not for posters, flyers, social pictures, the store, slides other than the first and the last, or web pages.
- Use the drawing as it is. Do not recolour it, crop a detail out of it, or add stars, photographs or other layers.

## Combining elements

| | Facets look | Bands look | Aurora (motion) |
|---|---|---|---|
| Title + check-mark | ✔ | ✔ | ✔ |
| Facet clusters | ✔ | ✘ | ✘ |
| Navy band + ticked boxes | ✘ | ✔ | ✔ |
| Call-to-action band + arrow | ✘ (plain Archivo call to action instead) | ✔ | ✔ |
| Check-mark bullets on white | ✔ | — | ✔ |
| QR tile | ✔ | — | ✘ |
| Gradient line | ✘ | ✘ | ✔ landscape screens |

**Quiet pieces** (documents, anything built around a photo, badges, certificates, the store's product images) use neither look and none of the devices above except the title, the check-mark and its lists. There the **gradient line** carries the brand.

The **status label** and the **date box** go with any look: they belong to the text they stand in. The **social post** and the **photo overlay** are a look of their own (`12-social-media.md`), and so is the **brochure cover**.
