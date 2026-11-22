# 05 · Graphic elements

Eight elements make up everything Arctic AI draws. All of them are sharp-edged and coloured from the palette's gradients. Use the files; do not redraw them.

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

## Check-mark

Two gradient facets: a short arm (blue → teal) and a long arm (teal → flare green) that shoots up to the right. It means **done**: decided, working, in use. That is why it ends a title such as PUHEISTA TUOTANTOON.

| File | For |
|---|---|
| `check-mark.svg` | White backgrounds |
| `check-mark-on-navy.svg` | Navy backgrounds (short arm `#11946F` → teal; flare arrives earlier) |
| `check-mark-boxed.svg` | Ticked box, navy outline, on white |
| `check-mark-boxed-on-navy.svg` | Ticked box, white outline, on navy |

Three uses, and only these:

1. **Ending the title**, in place of a full stop. Width 0.86em, height 0.92em of the title size; lower tip on the baseline. One per piece.
2. **List bullets.** 0.78em wide, in front of each line of a list.
3. **Ticked boxes** in the large list on a navy band. The check-mark is bigger than its box and shoots out of the top-right corner: that overshoot is the point, do not shrink the mark to fit inside.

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

## Call-to-action band and arrow

A flare-green band that starts at the left edge and ends in a **slanted cut**: the bottom corner sits 0.425 × the band's height further left than the top corner. It holds the call to action in Archivo (navy) followed by the arrow.

- Gradient: `linear-gradient(90deg, #1EFD6E 35%, #17B588 125%)`.
- Width: about 95% of the canvas on portrait formats, 75–80% on landscape. It never touches the right edge.
- Sits directly under the navy band, or alone near the bottom.
- The arrow (`arrow.svg`) is 1.7em wide and 0.8em high, 0.3em after the last word, navy. Use `arrow-white.svg` on navy.
- One per piece. This is the only large area of flare green.

## QR tile (print)

A white square with a navy outline, holding a QR code with navy modules.

- On A4: 47 mm square, 4.5 mm white padding inside (the quiet zone), 1 mm navy outline. In u: 22.4u square, 2.14u padding, 0.48u outline.
- Bottom-right, standing on the facet cluster, next to the call to action ("LIITY MUKAAN", "SCAN TO JOIN").
- `assets/elements/qr-placeholder.svg` is a placeholder that is visibly not a real code. Replace it before anything is printed. Test the real code with a phone at printed size.

## Button

A navy block with the gradient line along its bottom edge; on hover the line rises and floods the button green. **Buttons exist only where they can be clicked** (web pages, email, apps). They are never drawn in print, social images or video. Full specification: `08-buttons.md`.

## Gradient line

A thin horizontal line, blue → teal → flare. **It marks the top edge of something:** a screen, the content of a document, an image. It is the brand's mark on quiet pieces that have no facets and no bands.

| Use | How |
|---|---|
| **Screen** (website, slide, landscape video) | Across the very top edge, full width. 4 px on the web; about 0.45% of the width in video |
| **Document** (letter, minutes, report, invoice, press release) | Under the logo on page 1, exactly as wide as the text. On later pages: alone at the top of the text; the logo is not repeated |
| **Image** (a photo in a post, on a slide, in a leaflet) | Flush on the image's top edge, exactly as wide as the image |
| **Small printed pieces** (name badge, certificate, membership card) | Along the top edge of the piece |
| **Table**, only on a page that has no other line (a schedule, a price list) | On top of the table, in place of a filled header row |

Drawing it:

- **Direction:** always horizontal, blue on the left, flare green on the right. Never vertical, never reversed.
- **Width:** the full width of the thing it sits on (the text column, the image, the card). Never a short stub.
- **Thickness:** 4 px on web pages. In print: 1 mm on A4 and smaller, 1.5 mm on A3, 0.5% of the width on anything larger. On an image in a social layout: 0.5% of the canvas width.
- **Ground:** on white, or on the top edge of an image. Never on navy: the blue end disappears.
- **One per page.** A header line takes priority: images and tables further down that page go without their own. Several images in a row share one line across the whole row.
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
- It belongs to screens. In print and static social images use facets or bands instead. A still frame of the veils (`assets/aurora/`) may be used as a quiet backdrop for a slide or a video poster frame.
- Do not combine veils and facets in one layout unless the facets are only the logo itself.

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

**Quiet pieces** (documents, anything built around a photo, badges, certificates) use neither look and none of the devices above except the title, the check-mark and its lists. There the **gradient line** carries the brand.
