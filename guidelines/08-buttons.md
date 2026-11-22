# 08 · Buttons and links

One button style, called **Rise** (chosen 22 November 2026). Component: `components/buttons.css`.

## Where buttons belong

**A button is only used where it can actually be clicked or tapped:** web pages, web apps, email, interactive screens.

**Never draw a button in print, in a social image or in a video.** Nothing there can be clicked, so a button would be a false promise. Those media use the brand's other calls to action:

| Medium | Call to action |
|---|---|
| Web pages, web apps, email | **The button** |
| Poster, flyer, handout (bands look) | The green call-to-action band with the arrow |
| Poster, flyer, handout (facets look) | Archivo call to action ("LIITY MUKAAN") with a QR tile and the address |
| Social image, story | The green band, or an Archivo call to action with `arcai.fi` below it |
| Video | The same as a social image |

See `05-graphic-elements.md` for the band, the arrow and the QR tile.

## The idea

The website's gradient line sits under the button. On hover **the line rises and floods the button green, and the label flips to navy**. Green is where Arctic AI asks you to act; the button turns green the moment you reach for it.

## Anatomy

| Part | Value |
|---|---|
| Shape | Rectangle, **square corners**, no shadow |
| Height | 3rem (48 px) minimum |
| Padding | 1.5rem left and right |
| Label | Familjen Grotesk **600**, 1.0625rem (17 px), letter-spacing 0.005em, sentence case |
| Gradient line | 4 px along the bottom edge: `linear-gradient(90deg, #06547F, #17B588, #1EFD6E)` |
| Flood (hover fill) | `linear-gradient(90deg, #17B588, #1EFD6E)`, grows from the bottom edge |
| Icon (optional) | The arrow after the label, 1.3em wide, 0.7em gap; it steps 0.22em right on hover |

## Variants

| Variant | Class | At rest | Use |
|---|---|---|---|
| **Primary** | `.arcai-btn` | Navy block, white label | The main action. One per view |
| **Secondary** | `.arcai-btn .arcai-btn--quiet` | White block, navy label, navy hairline (22%) | A second, lesser action beside or below the primary |
| **Primary on navy** | inside `.arcai-on-navy` or `.arcai-band` | White block, navy label | On a navy surface |
| **Secondary on navy** | same, with `.arcai-btn--quiet` | Transparent, white label, white hairline (45%) | On a navy surface |

All four carry the gradient line and flood green on hover with a navy label.

## States

| State | What changes | Timing |
|---|---|---|
| Rest | Navy (or white) block with the gradient line | — |
| **Hover** | Green flood rises from the line to the top; label turns navy; arrow steps right | Flood 340 ms, colour 280 ms, `cubic-bezier(0.2, 0.7, 0.2, 1)` |
| **Pressed** | Sinks 1 px and scales to 98.5%; the flood brightens toward flare | 180 ms |
| **Keyboard focus** | 3 px blue outline, 3 px away (flare green outline on navy) | instant |
| **Done** (`.is-done`) | The arrow slides out and the check-mark is struck in its place | 450 ms |
| **Disabled** | Navy at 12% with a greyed line, label navy at 45%; no hover | — |
| Reduced motion | Every state still shows; nothing travels | — |

## Code

```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="components/buttons.css">

<button class="arcai-btn">
  <span class="arcai-btn__label">Liity verkostoon</span>
</button>

<a class="arcai-btn arcai-btn--quiet" href="/fi#toiminta">
  <span class="arcai-btn__label">Mitä teemme</span>
</a>

<!-- with the arrow, and a check-mark that replaces it when the action succeeds -->
<button class="arcai-btn">
  <span class="arcai-btn__label">Ilmoittaudu</span>
  <span class="arcai-btn__icon" aria-hidden="true">
    <svg class="arcai-btn__arrow" viewBox="0 0 64 30"><path d="M0 10.5H40V1L64 15L40 29V19.5H0Z"/></svg>
    <svg class="arcai-btn__check" viewBox="11 6 129 138"><path d="M13 93L33 72L58 101L50 140Z" opacity=".72"/><path d="M58 101L136 10L50 140Z"/></svg>
  </span>
</button>
```

- Use `<button>` for actions and `<a>` for navigation; the class works on both.
- The icon is optional. The check-mark `<svg>` is only needed on buttons that confirm with `.is-done`.
- To confirm an action, add `.is-done` when it succeeds. Announce the result in text as well; the icon alone is not a message.
- Forced states for documentation and screenshots of interfaces: `.is-hover`, `.is-focus`, `.is-active`.

## Wording

- Say what happens: "Liity verkostoon" (Join the network), "Hae jäsenyyttä" (Apply for membership), "Ilmoittaudu" (Sign up), "Lue säännöt" (Read the rules). Not "Lähetä", "Klikkaa tästä", "Submit", "Click here".
- 1–3 words, sentence case, no full stop, no exclamation mark. Finnish first; the English page gets its own label.
- The same action keeps the same words everywhere.

## Text links

- Blue `#06547F`, Familjen Grotesk 600–700. No underline at rest, underline on hover and focus.
- Inside running text: always underlined, so they do not rely on colour alone.
- Focus: `outline: 2px solid #06547F; outline-offset: 3px`.

## Accessibility

- Contrast: white on navy 13.7:1; navy on the green flood between 5.3:1 (teal end) and 10.1:1 (flare end).
- Minimum target 48 px high; keep 8 px between neighbouring buttons.
- Focus is always visible and never removed.
- Hover is not needed to understand the button: at rest it already reads as a button.
- `prefers-reduced-motion`: transitions collapse; states still change.

## Do not

- Draw a button anywhere it cannot be clicked: print, social images, video, slides shown on a screen.
- Round the corners, add a shadow or a glow, or make a pill.
- Set the label in Archivo, in uppercase, or in a colour other than white or navy.
- Change the gradient, move the line to another edge, or thicken it beyond 4 px.
- Fill the button green at rest: green is the answer to hover.
- Use more than one primary button in a view, or a row of three or more buttons.
- Invent other button styles: outline-only buttons, icon-only circles, gradient-filled buttons.
