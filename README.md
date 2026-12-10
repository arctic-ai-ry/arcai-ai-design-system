# Arctic AI design system

Everything an AI assistant (or a person) needs to make web pages, social media, store images, print, brochures, the media kit and animated material that looks and reads like **Arctic AI Association ry**.

Version 1.2 · 5 December 2026. It carries the look and the wording of arcai.fi as rebuilt for its launch on 8 December 2026.

Open `index.html` for a visual overview.

## How to use it with AI

**1. With a coding agent** (Claude Code, Cursor, Codex, ChatGPT with a code sandbox): the best results.

Give the agent this folder, or its web address once it is online, and ask for what you need:

```
Read AGENTS.md in the Arctic AI design system at <path or URL> and follow it exactly.
Make a LinkedIn picture announcing our event: <name, date, time, place>.
Render a PNG and show it to me.
```

The agent reads `AGENTS.md`, copies a template, changes the words, and renders an image or video with the scripts in `tools/`.

**2. With a chat assistant that cannot open files:** attach or paste `design-system.full.md` (all guidelines in one file), plus the logo if it accepts images. Good for copy, captions and planning.

**3. With image or video generators:** use them for background art or footage only, with the prompts in `guidelines/09-working-with-ai-tools.md`. The logo, titles and check-marks are always added afterwards from the real files.

More ready-made prompts: `guidelines/09-working-with-ai-tools.md`.

## Three jobs, step by step

Three things are made again and again. Each has a numbered path from "I need a new one" to "it is in use", so that everyone's material comes out the same.

| Job | Follow |
|---|---|
| A social post for LinkedIn or Facebook | "Step by step: a new post" in `guidelines/12-social-media.md` |
| A product image for the Holvi store | "Step by step: a new product image" in `guidelines/13-holvi-store.md` |
| An updated media kit | "Step by step: an updated kit" in `guidelines/14-media-kit.md` |

## What is inside

| Folder | Contents |
|---|---|
| `AGENTS.md` | The entry point for AI: the look, the hard rules, where to find things |
| `design-system.full.md` | Every guideline in one file |
| `guidelines/` | Fourteen short documents: brand core, logo, colour, typography, graphic elements, still media, motion, buttons, AI tools, checklist, web pages, social media, Holvi store, media kit |
| `tokens/` | Colours, type, layout and motion values as JSON, CSS variables and a Tailwind theme |
| `assets/` | Logo (SVG, PNG), check-marks, arrow, gradient line, status meters, facet clusters, aurora stills, the social post base and photo overlay, the finished LinkedIn banner, the brochure cover background |
| `components/` | `arcai.css` (layout blocks, status label, date box, name band), `web.css` (web pages), `brochure.css` (A4 brochure pages), `buttons.css` (the button), `aurora.js` (the animated aurora), `social.js` (social post, overlay and LinkedIn banner), `motion.js` (animation presets), `lang.js` (language switch) |
| `templates/still/` | The social post and the photo overlay, the LinkedIn banner, the Holvi product image and banner, the brochure cover, the two approved A4 layouts, an A4 document, and five older social formats |
| `templates/media-kit/` | The association's media kit, seven A4 pages in Finnish and English, and the Arctic AI Alliance picture |
| `templates/motion/` | Three animated formats (story, square, landscape) |
| `tools/` | Scripts that turn a template into a PNG, PDF, MP4 or GIF |
| `examples/` | Rendered samples: social pictures, store images, videos |
| `llms.txt` | An index for AI crawlers, for when this is hosted online |

## Rendering

Requirements: [Node.js](https://nodejs.org) 22 or newer, and Chrome, Chromium or Edge. Video also needs [ffmpeg](https://ffmpeg.org). Nothing to install with npm.

```
node tools/render-still.mjs "templates/still/social-post.html?title=Tule|mukaan&sub=Join us · arcai.fi" --scale 2 --out post.png
node tools/render-still.mjs "templates/still/social-overlay.html?photo=my-photo.jpg" --out photo-post.png
node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Henkilöjäsen&sub=2026–2027" --out holvi-tuotekuva-henkilojasen.png
node tools/render-still.mjs templates/media-kit/media-kit.html --out "Arctic AI Association ry – mediapaketti 2026-12 FI.pdf"
node tools/render-still.mjs templates/media-kit/media-kit.html --lang en --out "Arctic AI Association ry – media kit 2026-12 EN.pdf"
node tools/render-still.mjs templates/still/print-a4-bands.html --out sheet.pdf
node tools/render-still.mjs templates/still/print-a4-bands.html --lang en --out sheet-en.pdf
node tools/render-video.mjs templates/motion/story-1080x1920.html --out story.mp4
node tools/render-video.mjs templates/motion/square-1080.html --out post.gif
```

You can also simply open any template in a browser to look at it. The templates load their fonts from Google Fonts, so they need an internet connection.

## What is approved and what is derived

| Approved by the association | Derived from those in this system |
|---|---|
| Logo, colours, typefaces | The older social templates (square, portrait, story, landscape, photo post) |
| The two A4 layouts (facets, bands), first made for the volunteer fair | Animated templates and the motion rules (drift and snap, the presets, timings) |
| The voice: plain, concrete, peer to peer; Finnish first (approved from three samples) | The copy in the templates and the headline bank, written in that voice |
| Check-mark and ticked box | Clear space and minimum sizes for the logo |
| The facet artwork on the A4 sheet | Symbol-only logo file, on-navy check-marks as files, arrow as a file |
| The aurora animation and gradient line on arcai.fi | Web type scale; `u`-based proportions |
| The gradient line in print: under a document's header and as the top border of images | The A4 document template; the line's thickness and spacing |
| The button style "Rise" (chosen from five proposals), for clickable media only | The Holvi banner; the brochure cover layout |
| The look of arcai.fi, December 2026: status labels, cards with a hairline, date box, arrow link, navy and green bands as sections, the button's hover | `components/web.css`, a port of the website's own styles |
| The wording of arcai.fi, December 2026: mission, tagline, vision, names, calls to action | The copy in the templates, taken from the website |
| The social style, December 2026: the social post (name band, Finnish title, English line, veil and logo at the foot) and the photo overlay | |
| The LinkedIn banner, December 2026: the profile size and the page size | |
| The Holvi product image, December 2026: the fee card and the event card | |
| The brochure cover background, from the first media kit, for covers and closing pages | |
| The media kit and the Arctic AI Alliance picture, December 2026 | |

Derived items follow the approved pieces as closely as possible, but have not each been signed off. Treat them as the working standard and correct them here when something is decided differently.

## Putting it online

The folder is a static site. Upload it as it is (for example to GitHub Pages) and share the address:

- People open `index.html`.
- AI agents read `llms.txt` or `AGENTS.md`. All links are relative, so they work from any address.

## Keeping it current

- Change a value in `tokens/tokens.json` **and** `tokens/tokens.css` (and `tailwind-theme.css`) together.
- After editing any guideline, rebuild the one-file version: `node tools/build-bundle.mjs`.
- After editing a template, re-render its preview: `node tools/render-still.mjs templates/still/<name>.html --out templates/still/<name>.png`.
- **The website leads.** When the look or the wording of arcai.fi changes, bring the change here: `components/web.css` for the look, `guidelines/01-brand-core.md` for the words.
- The status meters are generated: `node tools/build-status.mjs`. The social bases and overlays in `assets/social/` are rendered from `templates/still/social-post.html?blank` and `social-overlay.html`, the LinkedIn banners from `templates/still/linkedin-banner.html` at `--scale 2`; the brochure backgrounds from `components/cover-still.html`.
- `print-a4-facets.html` and `print-a4-bands.html` are the two approved layouts with the association's own content. The volunteer-fair originals are in `templates/still/campaign-examples/`; their generator scripts (`build.mjs`) are in `volunteer_recruitment_A4_pamphlets/`.
- The print and story templates have Finnish and English text side by side (`<span lang="fi">`, `<span lang="en">`). Change both, and re-render both previews (`--lang en` for the `.en.png`).
- The media kit follows arcai.fi: when a fact, an activity's status, an event or a contact changes, update it by the steps in `guidelines/14-media-kit.md`: the PDFs, the previews, and the kit's pages on arcai.fi.
- New approved pieces belong in `templates/` with a PNG preview, and a line in `guidelines/06-still-media.md`.

## Fonts and licences

Archivo (Omnibus-Type) and Familjen Grotesk are free under the SIL Open Font License and are loaded from Google Fonts. The logo and graphic elements belong to Arctic AI Association ry.
