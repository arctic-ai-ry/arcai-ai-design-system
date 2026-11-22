# 04 · Typography

Two typefaces, both free on Google Fonts (SIL Open Font License).

| Role | Typeface | Setting |
|---|---|---|
| **Largest titles** (headline, call to action) | **Archivo** (Omnibus-Type), variable | Weight **900** (Black), width **125%** (Expanded, the widest), **uppercase** |
| **Everything else** (sub-headings, body, lists, navigation, buttons, captions) | **Familjen Grotesk** | **600–700** for headings, **400–500** for body |

Never add a third typeface. Never use italics. Navy for text, blue for sub-headings and links.

## Loading the fonts

Web and HTML templates:

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Familjen+Grotesk:wght@400..700&display=swap" rel="stylesheet">
```

```css
.title { font-family: 'Archivo', 'Arial Black', sans-serif; font-weight: 900; font-stretch: 125%; text-transform: uppercase; }
body   { font-family: 'Familjen Grotesk', 'Segoe UI', Arial, sans-serif; }
```

The `wdth` axis must be requested in the URL, or `font-stretch: 125%` does nothing. If a renderer ignores `font-stretch`, use `font-variation-settings: "wdth" 125, "wght" 900`.

Desktop and design tools: download both families from Google Fonts. Archivo's download contains static files; the title style is **Archivo Expanded Black** (`Archivo_Expanded-Black.ttf`).

Pitfalls:

- **"Archivo Black" is a different family** (normal width). It is not the brand title font.
- If a tool cannot set width 125% (some slide and document editors cannot), do not stretch the text horizontally to fake it. Either place the title as an image rendered from a template, or use Archivo at weight 900 and normal width and say so in your hand-over note.
- Familjen Grotesk has no weights above 700. Do not synthesise a heavier one.

## The title

- Archivo 900, width 125%, uppercase, line-height **0.9**, letter-spacing **−0.012em**, navy.
- 2–4 words on 1–3 lines. Break lines by meaning ("PUHEISTA / TUOTANTOON"), not by width. Never hyphenate or split a word.
- Left-aligned. Never centred, never justified.
- It **ends with the check-mark** in place of a full stop: width 0.86em, height 0.92em, 0.04em after the last letter, its lower tip on the baseline (`vertical-align: -0.027em`).
- At full size (11% of the canvas width) a line holds about 8 characters plus the check-mark; each letter is about 0.9 of the type size wide. For longer lines reduce the size, down to 7% of the width. If it still does not fit, choose other words.
- **Finnish words are long.** A ten-letter word such as TUOTANTOON needs about 8.6% of the width (51 pt on A4), and that is normal. Use the same size for the Finnish and the English version of a piece, and for both sheets of a pair.
- One title per piece. A call to action ("LIITY VERKOSTOON", "TULE MUKAAN") may use the same style one step smaller; it does not get a check-mark.

## Scale for layouts (print and social)

Sizes are in **u = 1% of the canvas width** (portrait and square). For landscape formats, u = 0.75% of the width. The pt column is the approved A4 sheet.

| Style | Typeface | Weight | Size | A4 | Line height | Tracking | Colour |
|---|---|---|---|---|---|---|---|
| Title | Archivo 125% | 900 | 11u for short words, 8.6u for long ones (min 7u) | 66 pt / 51 pt | 0.9 | −0.012em | Navy |
| Call to action | Archivo 125% | 900 | 7.4–8.4u | 44–50 pt | 0.92 | −0.012em | Navy |
| Band list | Familjen Grotesk | 700 | 7.7u | 46 pt | 1.24 | −0.01em | White on navy |
| Heading | Familjen Grotesk | 700 | 4.9u | 29 pt | 1.0 | −0.008em | Blue |
| Lead | Familjen Grotesk | 400, names in 700 | 4.5u | 27 pt | 1.16 | −0.005em | Navy |
| Link / URL | Familjen Grotesk | 700 | 4.2u | 25 pt | 1.0 | 0 | Blue |
| List | Familjen Grotesk | 700 | 4.0u | 24 pt | 1.38 | 0 | Navy |

Rules of thumb:

- Headings are clearly larger than the list below them (about 1.2×).
- Nothing on a poster or social graphic is smaller than **4u** (24 pt on A4, 43 px on a 1080 px post). If text must be smaller to fit, there is too much text.
- A poster must be readable from two metres: title, one sentence, a short list.

CSS classes for all of these are in `components/arcai.css` (`.arcai-title`, `.arcai-cta`, `.arcai-lead`, `.arcai-heading`, `.arcai-checks`, `.arcai-link`).

## Scale for the web

Starting points for pages and components (rem):

| Style | Typeface | Weight | Size | Line height |
|---|---|---|---|---|
| Page title (h1) | Archivo 125%, uppercase | 900 | `clamp(2.5rem, 8vw, 6rem)` | 0.9 |
| Section heading (h2) | Familjen Grotesk | 600 | `clamp(1.75rem, 3.2vw, 2.5rem)` | 1.1 |
| Sub-heading (h3) | Familjen Grotesk | 600 | 1.375rem | 1.2 |
| Body | Familjen Grotesk | 400 | 1.125rem | 1.5 |
| Small / caption | Familjen Grotesk | 500 | 0.9375rem | 1.4 |
| Navigation, buttons | Familjen Grotesk | 500–600 | 1rem | 1.2 |

- Archivo is for the page title, and for chapter titles in a long document such as a guide. Section headings inside a page, cards, navigation and buttons are Familjen Grotesk.
- Body line length: 45–75 characters.
- Sentence case everywhere except the Archivo title.

## Do not

- Set body text, sub-headings or long sentences in Archivo.
- Set the title in lower case, in a lighter weight, or at normal width.
- Use all caps in Familjen Grotesk, letter-spaced labels, underlines for emphasis, or italics.
- Centre text, or wrap it around graphics.
- Apply gradients, outlines or shadows to type.
