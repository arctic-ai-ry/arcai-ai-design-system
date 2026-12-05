# 03 · Colour

Five colours. Nothing else: no black, no grey, no extra accents.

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

- **White: 60–75%** of the surface. It is the background. (The one exception is the brochure cover background, below.)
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
| **Gradient line** | `linear-gradient(90deg, #06547F, #17B588, #1EFD6E)` | A thin line on the top edge of a screen, of a document's content or of an image; the base of the button; the lit steps of a status label |
| **Call-to-action band** | `linear-gradient(90deg, #1EFD6E 35%, #17B588 125%)` | The green band: flare, drifting toward teal at the right |
| **Navy band** | `linear-gradient(115deg, #013047 55%, #06547F 135%)` | Navy with a hint of blue in the lower-right corner |
| **Facet ramp** | Navy 0 · Blue 0.34 · Teal 0.70 · Flare 1.0 | Each facet takes a slice of this ramp along its longest edge |
| **Check-mark** | Short arm Blue → Teal; long arm Teal → Flare (flare reached at 80%) | See `05-graphic-elements.md` |
| **Brochure cover background** | Three layers, see below | The cover and closing page of a brochure or a presentation. Nowhere else |

Rules:

- Linear gradients only. No radial glows, no mesh gradients, no rainbow or multi-hue blends. (The brochure cover background is one fixed drawing and is used as it is.)
- A gradient never runs from navy straight to flare green without passing through blue and teal.
- No gradient on text.
- On the website the gradient line is interpolated in OKLab (`linear-gradient(to right in oklab, …)`), which keeps the middle bright. Use that where CSS supports it.

## Tints of navy

Interfaces and documents need a hairline and a quieter text colour. They are navy with opacity, never new colours:

| Tint | Value | Where |
|---|---|---|
| Hairline | navy at 12%, `rgb(1 48 71 / 0.12)` | The outline of a card, the rules of a table |
| Divider | navy at 25%, `rgb(1 48 71 / 0.25)` | The line between open columns and between rows |
| Secondary text | navy at 72%, `rgb(1 48 71 / 0.72)`, still 7:1 on white | Text inside cards, notes, captions |
| Status step, off | navy at 14% on white (`#DBE1E4`); white at 25% on navy (`#406475`) | The steps of a status label that are not lit |

Tokens: `--arcai-rule`, `--arcai-rule-strong`, `--arcai-text-quiet`, `--arcai-status-off`, `--arcai-status-off-on-navy`. Do not use the tints as fills or backgrounds.

## The one dark ground: the brochure cover background

A dark navy ground with two soft veils of teal and flare green rising to the right. It comes from the cover of the first media kit and was taken into the brand in December 2026, for one job: **the cover and the closing page of a brochure or of presentation material.** Everything between those two pages is white.

```css
background:
  linear-gradient(115deg, transparent 30%, rgb(30 253 110 / 0.18) 42%, transparent 55%),
  linear-gradient(100deg, transparent 45%, rgb(23 181 136 / 0.22) 58%, transparent 70%),
  radial-gradient(120% 70% at 85% 0%, #0A4F6F 0%, #013047 55%, #001C2B 100%);
```

- Token `--arcai-cover-ground`, class `.arcai-cover`, files `assets/backgrounds/brochure-cover-*.png`.
- Its two extra tones, `#0A4F6F` and `#001C2B`, exist only inside this background. They are never used for text, lines or fills.
- On it: white text, the negative logo, the on-navy check-mark. Flare green may mark one short line (10:1 on navy). No facets, no bands, no gradient line.
- Use the drawing as it is. Do not recolour it, add stars or photographs, or build other dark backgrounds from it.
- How to lay out a cover: `06-still-media.md`.

## Print

- Use the CMYK values above for commercial printing. For home and office printers, send RGB (sRGB) and let the driver convert.
- **Flare green is outside the print gamut.** It prints duller than on screen. Do not rely on it as a large flat area in print; inside gradients and the check-mark it holds up well.
- Large navy areas use a lot of ink and can band on small printers. One band is fine; a full navy page is not (and breaks the white-ground rule anyway).

## Do not

- Use pure black `#000000` or greys for text, lines or shadows.
- Add colours for categories, states or decoration. Vary weight, size and position instead.
- Tint the white background (no cream, no light blue, no mist).
- Fill a whole page or post with navy or green. A dark page is always the brochure cover background, and only on a cover or a closing page.
- Put the aurora veils, the facets or the full-colour logo on a dark background. On navy and on the cover background the logo is the negative version.
