# 07 · Motion: animated media for the web and social

Start from a template in `templates/motion/`. Each is an HTML page that plays in a browser and renders to video with `tools/render-video.mjs`. Rendered samples are in `examples/`.

| Template | Size | Length | What happens |
|---|---|---|---|
| `story-1080x1920.html` | 1080 × 1920 | 8 s loop | Aurora veils drift; title rises; check-mark strikes; navy band wipes in; boxes are ticked one by one; green band slides in |
| `square-1080.html` | 1080 × 1080 | 7 s loop | Facets crystallise out of the corners; title rises; check-mark strikes |
| `landscape-1920x1080.html` | 1920 × 1080 | 8 s loop | Gradient line draws across the top; aurora veils; title; green band |

## The idea: drift and snap

Arctic AI moves at **two speeds and nothing in between**.

- **Drift** is the aurora. Soft veils of light move slowly and never stop. Nothing about them is sudden.
- **Snap** is everything sharp: titles, check-marks, bands, facets. They arrive fast and land softly, once, and then hold still.

The contrast between the two is the brand in motion: a calm northern sky, and people who get things done under it.

## Principles

1. **White ground, always.** The first and last frames are white with the logo. No dark frames, no fades to black.
2. **Up and to the right.** Things rise, wipe left-to-right, or grow toward the upper right, following the facets and the check-mark. Nothing falls, and nothing moves right-to-left.
3. **Sharp things stay sharp.** No motion blur, no morphing, no squash and stretch, no bounce, no elastic overshoot, no spin, no 3D flips. A facet may fade and scale slightly as it appears; it never bends.
4. **Reading order is animation order.** Logo → title → check-mark → sentence → list → call to action. One thing at a time.
5. **The check-mark is the punctuation.** It lands after the title, like the full stop it replaces. Lists are ticked one line at a time.
6. **Then hold.** Once everything is in, nothing moves except the aurora and the arrow. Hold the complete layout for at least 2.5 s.
7. **The logo does not perform.** It is there from the first frame, or fades up once. Its facets are never animated separately.

## Timing

| Token | Value | Use |
|---|---|---|
| `press` | 120 ms | Press feedback on a button |
| `hover` | 200 ms | Hover and focus changes |
| `enter` | 400 ms | Small things arriving: check-mark, list row, lead text, link |
| `title` | 700 ms | Title lines and bands |
| `line` | 900 ms | The gradient line drawing across |
| `stagger` | 80 ms | Between title lines. List rows: 250 ms apart. Facets: 25–30 ms apart |

| Easing | Curve | Use |
|---|---|---|
| **snap** | `cubic-bezier(0.16, 1, 0.3, 1)` | Default for everything sharp: fast start, long soft landing |
| **glide** | `cubic-bezier(0.65, 0, 0.35, 1)` | Moves that start and end on screen: the gradient line, loops, fades out |
| **drift** | `linear` | The aurora and other ambient loops |

Tokens: `tokens/tokens.css` (`--arcai-dur-*`, `--arcai-ease-*`).

## Signature moves

Presets in `components/motion.js`. Use these; do not invent new entrances.

| Preset | Element | What it does | Time |
|---|---|---|---|
| `rise` | Title line | Rises from behind its own baseline, as if from under a mask | 700 ms snap, lines 80 ms apart |
| `strike` | Check-mark | Drawn left to right: short arm, then the long arm shoots up-right | 400 ms snap, 150 ms after the title has landed |
| `strikeBullet` | List bullet / ticked box | The same strike on a list item's check-mark | 400 ms snap |
| `fadeUp` | Logo, lead, list row, link | Fades in while rising 0.4em | 400 ms snap |
| `bandIn` | Navy band | Wipes in from the left edge | 700 ms snap |
| `slideIn` | Green band | Slides in from the left, slanted end leading | 700 ms snap |
| `crystallise` | Facets | Each facet fades in and settles, spreading outward from its corner | 500 ms snap each, 25–30 ms apart |
| `lineWipe` | Gradient line | Grows from the left edge to full width | 900 ms glide |
| `nudge` | Arrow | Moves 0.16em right and back, forever | 1.6 s glide loop |
| `fadeOut` | The whole stage | Clears to white (logo and aurora stay) | 400 ms glide |

## A standard 8-second piece

```
0.0   white, logo, aurora drifting           (this is also the last frame: the loop is seamless)
0.4   title lines rise
1.15  check-mark strikes
1.6   lead sentence fades up
2.1   navy band wipes in
2.6   list rows arrive and are ticked, 250 ms apart
3.7   green band slides in; arrow starts to nudge
4.3   link fades up
4.7 – 7.5   hold (at least 2.5 s)
7.5   stage fades out to white
```

Lengths: 6–8 s for a loop or story; up to 15 s when there are two or three scenes. For longer videos, treat each scene as its own piece: clear the stage, then build the next.

## The aurora

The animated background of arcai.fi, ported unchanged to `components/aurora.js`.

**What it is:** three translucent veils drawn on a small canvas, stretched over the area and blurred. Each veil is a horizontal band whose top and bottom edges wave slowly. On the web the veils lean toward the pointer and their hue shifts slightly as it moves left and right.

| Veil | Hue | Vertical position | Speed | Opacity | Thickness |
|---|---|---|---|---|---|
| 1 | 146° (flare green) | 0.24 | 0.22 | 0.62 | 0.17 |
| 2 | 163° (teal) | 0.30 | 0.16 | 0.50 | 0.15 |
| 3 | 198° (blue) | 0.27 | 0.13 | 0.42 | 0.16 |

- Position and thickness are fractions of the canvas height; the layer is then squashed to 72% vertically, so the veils sit in the **upper third** of the area, behind the logo and title.
- Each edge moves as two sine waves (`sin(3.2x + speed·t)·0.035 + sin(1.3x − 0.65·speed·t)·0.055`). One full sway takes 30–50 seconds. It never loops visibly.
- Colour: a vertical gradient inside each veil, transparent → `hsla(hue, 76%, 44%)` → `hsla(hue, 70%, 34%)` → transparent.
- Blur: 10 px on the web; about 1% of the shorter side in video (10 px at 1080, 14 px at 1920 wide).
- Pointer: hue swings ±11° across the width (stays within green–blue); veils bulge toward the pointer. Disabled in video.
- On the website it is drawn at 10 frames per second and the blur hides the steps. For video, draw every frame.
- `prefers-reduced-motion`: one still frame (second 1.4), no animation.

**Use**

```html
<div id="aurora"></div>
<script src="components/aurora.js"></script>
<script>
  ArcaiAurora.mount('#aurora', { fixed: true, parallax: true });   // full-page background, as on arcai.fi
  // ArcaiAurora.mount(box);                                       // inside a hero or card
  // ArcaiAurora.mount(box, { time: 1.4 });                        // a still frame
</script>
```

Options: `fixed`, `parallax`, `interactive`, `fps`, `blur`, `scaleY`, `shiftY` (move the veils down or up), `pointer`, `time`, `curtains`. Methods: `seek(seconds)`, `start()`, `stop()`, `setPointer(x, y)`, `destroy()`.

**Rules**

- On white only. Content sits on top of it; navy text stays readable.
- One aurora per screen, behind the top of the page. Do not tile it, mask it into shapes, or put it inside buttons or cards as decoration.
- Do not change the hues, add veils, or raise the opacity. If it competes with the text, it is wrong.
- Never replace it with a video or photo of real northern lights.
- Still frames for slides and posters: `assets/aurora/`.

## Making a video

1. Copy a template from `templates/motion/`. Change the words.
2. Open it in a browser to preview. Add `?t=5` to the address to freeze on any second.
3. Adjust the timeline at the bottom of the file:

```js
const tl = ArcaiMotion.timeline({ duration: 8, aurora, auroraStart: 1.4 });
tl.add('.arcai-title .row', 'rise', { at: 0.4, stagger: 0.08 })
  .add('.arcai-tick', 'strike', { at: 1.15 })
  .add('.stage', 'fadeOut', { at: 7.5 });
ArcaiMotion.run(tl, { holdAt: 6 });
```

4. Render:

```
node tools/render-video.mjs templates/motion/story-1080x1920.html --out story.mp4
node tools/render-video.mjs templates/motion/story-1080x1920.html --lang en --out story-en.mp4
node tools/render-video.mjs templates/motion/square-1080.html --out post.gif
node tools/render-still.mjs  templates/motion/story-1080x1920.html --t 6 --out cover.png
```

The renderer steps through the timeline frame by frame, so the video is smooth and identical every time, whatever the speed of the computer.

**Loops without a jump.** With `auroraLoop` on (the default), the aurora eases forward and back once per loop, so the last frame equals the first. Clear the stage with `fadeOut` in the final half second.

## Delivery

| Where | Format | Size | Notes |
|---|---|---|---|
| Instagram / Facebook Reels and Stories, TikTok, Shorts | MP4 (H.264), 30 fps | 1080 × 1920 | Text between y = 250 and y = 1580 |
| Feed video (Instagram, LinkedIn, Facebook) | MP4 (H.264), 30 fps | 1080 × 1080 or 1080 × 1350 | Works without sound |
| Web hero, event screen, video opener | MP4 or WebM, 30 fps | 1920 × 1080 | On the web prefer the live `aurora.js` over a video file |
| Email, chat, places without video | GIF, 15 fps | 540 px wide | Last resort: large files, rough gradients. Use the facets template; the aurora bands badly in GIF |

- 30 frames per second. 60 adds nothing to this kind of motion.
- sRGB. No letterboxing, no blurred background fill: design for the format.
- **Sound:** none is defined. Videos must work silent. If music is needed, it is a human decision, and licensing must be clear.
- **Captions:** if there is speech, burn in captions in Familjen Grotesk 600, navy on a white panel or white on a navy panel, inside the safe zone.
- **Cover frame:** choose the hold frame (everything visible), not the first frame.

## Motion on the web

- Animate `transform`, `opacity` and `clip-path` only. Never animate layout properties.
- Page load: one orchestrated entrance (gradient line, title, check-mark). No scroll-triggered entrance on every section.
- Motion that answers an action (hover, press, open) is welcome and fast: 120–200 ms.
- Always honour `prefers-reduced-motion`: show the final state at once; the aurora becomes a still.
- Pause canvas animation when the tab is hidden (`aurora.js` does).
- Nothing flashes more than three times a second.

## AI video generators

Text-to-video models (Veo, Runway, Kling, Luma, Sora and similar) cannot hold the logo, the typeface or the check-mark exactly. Do not use them to produce the brand layer. See `09-working-with-ai-tools.md`.

## Do not

- Bounce, spin, wobble, shake, pulse or flip anything.
- Type text on letter by letter, or animate letters separately.
- Use glows, light sweeps, lens flares, particles, sparkles or stars.
- Draw a button in a video. Nothing in a video can be clicked; use the green band or a plain call to action.
- Fade through black, or cut to a dark frame.
- Animate the logo's facets, or build the logo on from pieces.
- Let the aurora move fast, change colour beyond green–blue, or cover the text.
- Run more than one entrance at a time, or keep things moving after they have landed (the arrow is the single exception).
