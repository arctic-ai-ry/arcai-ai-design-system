# 09 · Working with AI tools

How to get on-brand results from different kinds of AI. The short version: **AI arranges and writes; the brand's own files supply the logo, the type and the graphics.**

## Which tool for what

| Tool type | Good for | How to use this system |
|---|---|---|
| **Coding agents** (Claude Code, Cursor, Codex, ChatGPT with a code sandbox) | Posts, posters, stories, animations, web pages: anything built from the HTML templates | Give it this folder (or its URL). It reads `AGENTS.md`, edits a template, renders with `tools/` |
| **Chat assistants without file access** | Copy, captions, content plans, layout descriptions | Paste `design-system.full.md`, or just `01-brand-core.md` for copy. Give it the facts from arcai.fi as well: it must not supply its own |
| **Image generators** (Midjourney, GPT Image, Firefly, Flux, Ideogram, Imagen / "Nano Banana") | Photos-like imagery, abstract backgrounds | Background art only. Never logo, never text. Compose afterwards in a template |
| **Video generators** (Veo, Runway, Kling, Luma, Sora) | B-roll footage | Footage only. Titles, logo and graphics are added from the motion templates |
| **Design tools** (Canva, Figma, Google Slides) | Manual layouts by people | Set up colours, fonts and logo files once (values below) |

## Prompts for coding agents

Point the agent at the folder and say what you need. It needs very little else.

**A social post**

```
Read AGENTS.md and guidelines/12-social-media.md in the Arctic AI design system at <path or URL> and follow them exactly.
Make a LinkedIn and Facebook picture (1080 × 1350) announcing: <what, when, where>.
Start from templates/still/social-post.html. Finnish title of at most three words, one English line under it.
Use only the facts I gave you. Render a PNG with tools/render-still.mjs and show it to me. Do not change the look;
if the text does not fit, propose shorter text instead of smaller type.
```

**A photo for social media**

```
Read guidelines/12-social-media.md in the Arctic AI design system at <path or URL>.
Put the photo overlay on this photo: <path>. Size 1080 × 1350. Keep faces out of the bottom fifth;
tell me if the crop cuts something important. Render with templates/still/social-overlay.html and show it to me.
```

**A product image for the Holvi store**

```
Read guidelines/13-holvi-store.md in the Arctic AI design system at <path or URL>.
Make the product image for: <product name; for an event also its date and theme>.
Use templates/still/holvi-product-1200.html. Show it to me at full size and at 220 px.
If a line is too long, propose a shorter one instead of smaller type.
```

**An updated media kit**

```
Read guidelines/14-media-kit.md in the Arctic AI design system at <path or URL> and follow its steps.
Update the media kit with: <what has changed, and where it stands on arcai.fi>.
Change the Finnish and the English text together and leave everything else as it is.
Render both PDFs, check every page, and show me the pages you changed.
```

**An animated story**

```
Read AGENTS.md and guidelines/07-motion.md in the Arctic AI design system at <path or URL>.
Make an 8-second animated story (1080 × 1920) for: <message>.
Start from templates/motion/story-1080x1920.html and use only the presets in components/motion.js.
Render an MP4 with tools/render-video.mjs and a cover frame with tools/render-still.mjs --t 6.
```

**A new format**

```
Read AGENTS.md and guidelines/06-still-media.md in the Arctic AI design system at <path or URL>.
I need <format and size>. Pick the closest template, keep the proportions in u units,
and show me a preview before doing variations. Tell me which look (facets or bands) you used and why.
```

**A web component**

```
Read AGENTS.md, guidelines/11-web-pages.md, 04-typography.md, 07-motion.md and 08-buttons.md in the Arctic AI design system.
Build <component> using tokens/tokens.css (or tokens/tailwind-theme.css), components/web.css, components/buttons.css and components/aurora.js.
Respect prefers-reduced-motion and keyboard focus.
```

## The brand brief (paste into any AI)

A compact version of the rules for tools that cannot read files:

```
BRAND: Arctic AI Association ry ("Arctic AI", arcai.fi): an independent, non-profit association founded in Oulu,
Finland, in October 2026. Mission: "Starting from Northern Finland, we help the Nordics learn AI and use it
responsibly, at work and in everyday life." Tagline (in English everywhere): "Arctic intelligence – Connecting people
and ideas." It is an association for people, open to everyone; no AI experience needed. It teaches AI literacy in
three parts: understand what AI is and is not, use it well, stay critical of it.
How it works: we help each other; open to everyone; neutral ground (partners get visibility, never endorsement);
we do what we teach; we work with others.
Activities and their dates, prices and status are on arcai.fi. Use only what stands there; never invent any.
LOOK: white background; navy text; one huge, wide, heavy uppercase title that ends with a green check-mark instead
of a full stop. In print: sharp gradient triangles ("facets", like a low-poly aurora) entering from the top-right and
bottom-right corners, OR a flat navy band plus a flare-green band with a slanted right end. On screens: soft aurora
veils on white. Lots of white space, few words.
COLOURS (only these): navy #013047, blue #06547F, teal #17B588, flare green #1EFD6E, white #FEFEFE.
Text is navy on white, white on navy, navy on green. Blue for links and for sub-headings in print. Never green text on white.
FONTS: titles in Archivo, weight 900, width 125% (Archivo Expanded Black), uppercase, line-height 0.9.
Everything else in Familjen Grotesk, 400–700. No other fonts.
SHAPES: sharp and square. No rounded corners, pills, drop shadows, glows or 3D.
BUTTON (web, email and apps only; never in print, social images or video): a navy rectangle with a thin
blue-to-teal-to-green gradient line along its bottom edge, white label in Familjen Grotesk 600. On hover a green flood
sweeps in from the left; the label turns navy. A second action is an arrow link: a label followed by an arrow.
GRADIENT LINE: a thin horizontal line, blue on the left to flare green on the right, on the top edge of a screen,
of a document's content (under the logo), of a photo or of a card. Never a divider, never under headings.
STATUS LABEL: a five-step slanted meter in the gradient line's colours plus a word, saying how far along an activity
is: Running (5 steps lit), Starting (4), In preparation (3), Planned (2), Blueprint (1). In Finnish: Käynnissä,
Alkamassa, Valmisteilla, Suunnitteilla, Luonnos. Always with the word. Plans are told as plans.
SOCIAL POST (LinkedIn, Facebook): white picture, 1080 × 1350. Top: the name "Arctic AI Association ry" between two
gradient lines. Middle: a Finnish Archivo title ending in the check-mark, one English line in blue under it. Bottom:
one aurora veil rising to the right, and the logo on white in the bottom-right corner. A photograph gets only that
bottom part as a transparent overlay, and no text.
DIRECTION: graphics and motion point from lower-left to upper-right.
NEVER: night-sky backgrounds, photographic northern lights, black, grey, purple, robots, brains, circuit boards,
holograms, stock "AI" imagery, stock photos of people, more than two fonts. The only dark ground is the brochure
cover background, supplied as a file, for the cover and closing page of a brochure.
VOICE: warm, plain and concrete; open to everyone; honest about what is ready. Say what, when, where and what it
costs. Short sentences, verbs and nouns. No superlatives, no buzzwords (revolutionary, cutting-edge, ecosystem,
synergy, unlock); at most one exclamation mark, in an invitation. Never invent dates, partners, numbers or results;
use [placeholders]. British spelling in English.
LANGUAGE: Finnish and English as separate versions, never mixed in one layout (except the social post above).
In Finnish write "tekoäly" ("AI" only in names such as Arctic AI, AI-Lounge), address a person as "sinä".
Headlines: 2–4 words, a fact or an invitation, e.g. "Liity jäseneksi", "Tule mukaan".
LOGO AND CHECK-MARK: supplied as files. Never draw or generate them; leave space for the logo.
```

## Image generators

Image models cannot reproduce the logo, the wordmark, the check-mark or the typefaces, and they misspell text. So:

1. **Generate only the background layer**, with no text and no logo.
2. **Compose in a template**: place the generated image as a rectangular block on the white page, then add logo, title and check-mark from the real files.
3. **Prefer the real facet files** (`assets/facets/`) over generated facets. Generate only when you need something the files cannot give.

**Prompt: abstract facet background**

```
Abstract low-poly crystalline shards, sharp flat triangular facets with smooth linear gradients,
colours only deep navy #013047, blue #06547F, teal #17B588 and bright green #1EFD6E, alternating light and dark facets
like folded paper catching light, shards pointing from lower-left to upper-right at about 40 degrees,
clustered in the top-right corner and breaking apart toward the centre, on a pure white #FEFEFE background,
large empty white area on the left and centre, flat vector illustration, crisp edges, no texture, no outlines
```

Avoid / negative prompt:

```
text, letters, logo, watermark, night sky, stars, dark background, black, photo of northern lights, glow, bloom,
lens flare, blur, 3D render, glossy, metallic, shadows, rounded shapes, circles, purple, pink, orange,
wireframe, outlines, mesh lines, robots, brains, circuit boards, holograms
```

**Prompt: photo for an event recap** (only when a real photo is not available, and never of invented "members")

```
Documentary photograph, natural window light, people at a casual community meetup in a bright Nordic room,
laptops and coffee on a wooden table, candid, eye-level, neutral colours with small touches of teal and green,
no text, no logos, no screens showing readable content
```

Label AI-generated photos honestly and never present generated people as real members or events.

Checks before using a generated image: no stray text or pseudo-logos; colours inside the palette (re-tint or discard if not); edges sharp; background truly white (`#FEFEFE`), not grey or cream.

## Video generators

Use generated footage only as a clip inside a brand frame, never as the whole piece.

- Generate footage without text, logos or overlays.
- Place it as a square-cornered rectangle in a motion template; title, check-mark, bands and logo come from the template.
- Do not ask a video model to animate the logo, to produce northern lights, or to render the title.
- The brand's own animation (aurora veils, facets, titles) is made with code (`templates/motion/`), which is exact and repeatable.

## Design tools: one-time setup

**Canva, Figma, Google Slides and similar**

- Colours: add the five HEX values as the brand palette, in this order: `#013047`, `#06547F`, `#17B588`, `#1EFD6E`, `#FEFEFE`.
- Fonts: **Archivo Expanded Black** for titles (upload the static font if the tool does not list it; "Archivo Black" is not the same) and **Familjen Grotesk** for everything else.
- Logos: upload the SVGs from `assets/logo/` (or the PNGs from `assets/logo/png/` where SVG is not accepted).
- Elements: upload `check-mark.svg`, `check-mark-on-navy.svg`, both boxed versions, `arrow.svg`, the facet clusters and the ten `status-*.svg` meters.
- Social media: upload `assets/social/post-base-*.png` (the base of a social post, to add words to) and `assets/social/overlay-*.png` (the transparent layer for photos).
- Brochures: upload `assets/backgrounds/brochure-cover-*.png` for covers and closing pages.
- Gradients: recreate the three in `03-colour.md` as saved styles.
- Title text style: uppercase, line spacing 0.9, letter spacing −1.2%.
- If the tool cannot set Archivo at width 125%, render the title from an HTML template and place it as an image.

## What AI gets wrong most often

| Mistake | Fix |
|---|---|
| Dark background with glowing aurora | White ground. Aurora is facets or soft veils on white. The one dark ground is the brochure cover file, on a cover |
| A plan told as a fact ("Arctic AI Week 2028 will be…") | Keep the status label and tell it as a plan with its condition |
| The old message ("from talk to production", "AI network of Northern Finland", "ecosystem") | The wording of arcai.fi in `01-brand-core.md` |
| A title or the name band on a photograph | A photograph gets the overlay only |
| Small text in a store product image | One large size; shorten the words |
| Rounded cards, pill buttons, soft shadows | Square corners, no shadows |
| A made-up button (outline, gradient-filled, rounded) | The one button in `components/buttons.css`; an arrow link for the second action |
| Card after card after card, or white boxes on navy | Alternate cards, open columns and rows; the ticked list on navy |
| A button drawn on a poster, flyer, social image or video | No buttons where nothing can be clicked: green band or plain call to action |
| "Archivo Black" or a generic bold sans for the title | Archivo, weight 900, width 125% |
| Title centred | Left-aligned on the margin |
| A redrawn or approximated logo | The file from `assets/logo/` |
| Emoji or font-glyph tick | `check-mark.svg` |
| Extra accent colours, grey text | Five colours; navy text |
| Too much text, small type | Cut text. Nothing under 4u |
| Facets under text, or mirrored | Corners only; never rotate or mirror |
| Gradient lines as dividers, under headings, or on a poster that has facets or bands | One line, on the top edge of a document's content or of an image, on quiet pieces only |
| Hype and sales talk ("revolutionary", "unlock the future", rows of exclamation marks) | Plain facts and invitations in the voice of `01-brand-core.md` |
| Invented facts: dates, partner names, member numbers, results | Only confirmed facts; `[placeholders]` for the rest |
| English only, or two languages in one layout | Finnish and English as separate versions; only the social post has an English line under the Finnish title |
| Volunteer-fair wording ("Open to everyone", "Volunteers wanted") used as the brand message | That was one campaign. Use the association's own message |
| Everything animating at once, bouncy easing | One thing at a time, `snap` easing, then hold |
