# 03 · Colour

Five colours. Nothing else, ever: no black, no grey, no extra accents.

| Name | HEX | RGB | CMYK | Job |
|---|---|---|---|---|
| **Navy** | `#013047` | 1 48 71 | C99 M32 Y0 K72 | All text. Wordmark. Navy bands. Arrows and outlines. Our "black" |
| **Blue** | `#06547F` | 6 84 127 | C95 M34 Y0 K50 | Sub-headings, links, URLs. Dark end of gradients |
| **Teal** | `#17B588` | 23 181 136 | C87 M0 Y25 K29 | Gradient mid-tone. Graphics only |
| **Flare green** | `#1EFD6E` | 30 253 110 | C88 M0 Y57 K1 | Light end of gradients. The call-to-action band |
| **White** | `#FEFEFE` | 254 254 254 | C0 M0 Y0 K0 | The ground of every layout. Text on navy |

Tokens: `tokens/tokens.json`, `tokens/tokens.css` (`--arcai-navy`, `--arcai-blue`, `--arcai-teal`, `--arcai-flare`, `--arcai-white`).

## How much of each

Measured from the approved sheets:

- **White: 60–75%** of the surface. It is the background, always.
- **Navy: 15–25%.** Type, and at most one band.
- **Gradients and green: 10–15%.** Facets, the check-mark, one call-to-action band.

If a layout looks dark, heavy or busy, there is too little white.

## Text and background pairs

Contrast ratios (WCAG). Body text needs 4.5:1; large text (24 px and up, or 19 px bold) needs 3:1.

| Text | Background | Ratio | Use |
|---|---|---|---|
| Navy | White | 13.7 | ✔ Everything |
| Blue | White | 8.1 | ✔ Sub-headings, links, URLs |
| White | Navy | 13.7 | ✔ Text on the navy band |
| Flare green | Navy | 10.1 | ✔ Sparingly: a highlighted word or number on navy |
| Navy | Flare green | 10.1 | ✔ Text on the green band |
| Navy | Teal | 5.3 | ✔ Text on the teal end of the green band |
| Blue | Flare green | 5.9 | ✔ |
| Teal | White | 2.6 | ✘ Never as text |
| Flare green | White | 1.4 | ✘ Never as text |
| White | Flare green or teal | 1.4 / 2.6 | ✘ Never |
| Blue | Navy | 1.7 | ✘ Never |

## Gradients

Gradients are how the aurora shows up. They always run between neighbouring colours in this order: **Navy → Blue → Teal → Flare green**.

| Gradient | CSS | Where |
|---|---|---|
| **Gradient line** | `linear-gradient(90deg, #06547F, #17B588, #1EFD6E)` | A thin line on the top edge of a screen, of a document's content or of an image; also the base of the button |
| **Call-to-action band** | `linear-gradient(90deg, #1EFD6E 35%, #17B588 125%)` | The green band: flare, drifting toward teal at the right |
| **Navy band** | `linear-gradient(115deg, #013047 55%, #06547F 135%)` | Navy with a hint of blue in the lower-right corner |
| **Facet ramp** | Navy 0 · Blue 0.34 · Teal 0.70 · Flare 1.0 | Each facet takes a slice of this ramp along its longest edge |
| **Check-mark** | Short arm Blue → Teal; long arm Teal → Flare (flare reached at 80%) | See `05-graphic-elements.md` |

Rules:

- Linear gradients only. No radial glows, no mesh gradients, no rainbow or multi-hue blends.
- A gradient never runs from navy straight to flare green without passing through blue and teal.
- No gradient on text.
- On the website the gradient line is interpolated in OKLab (`linear-gradient(to right in oklab, …)`), which keeps the middle bright. Use that where CSS supports it.

## Screens only: two tints

For interfaces you may need a hairline and a quieter text colour. Derive them from navy with opacity, never as new hex values:

- Hairline: navy at 12% (`rgb(1 48 71 / 0.12)`)
- Secondary text: navy at 72% (`rgb(1 48 71 / 0.72)`), still 7:1 on white

Do not use these in print or social graphics.

## Print

- Use the CMYK values above for commercial printing. For home and office printers, send RGB (sRGB) and let the driver convert.
- **Flare green is outside the print gamut.** It prints duller than on screen. Do not rely on it as a large flat area in print; inside gradients and the check-mark it holds up well.
- Large navy areas use a lot of ink and can band on small printers. One band is fine; a full navy page is not (and breaks the white-ground rule anyway).

## Do not

- Use pure black `#000000` or greys for text, lines or shadows.
- Add colours for categories, states or decoration. Vary weight, size and position instead.
- Tint the white background (no cream, no light blue, no mist).
- Fill a whole page or post with navy or green.
- Put the aurora, facets or logo on a dark background.
