# 08 · Buttons and links

One button style, called **Rise** (chosen 22 November 2026; its hover follows arcai.fi since December 2026). Component: `components/buttons.css`. Beside it stands the **arrow link**, for the second action.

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

The website's gradient line sits under the button. On hover **a green flood sweeps in from the left and the label flips to navy**, the same move as the line that draws under an arrow link. Green is where Arctic AI asks you to act; the button turns green the moment you reach for it.

## Anatomy

| Part | Value |
|---|---|
| Shape | Rectangle, **square corners**, no shadow |
| Height | 3rem (48 px) minimum |
| Padding | 1.5rem left and right |
| Label | Familjen Grotesk **600**, 1.0625rem (17 px), letter-spacing 0.005em, sentence case |
| Gradient line | 4 px along the bottom edge: `linear-gradient(90deg, #06547F, #17B588, #1EFD6E)` |
| Flood (hover fill) | `linear-gradient(90deg, #17B588, #1EFD6E)`, sweeps in from the left edge |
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
| **Hover** | Green flood sweeps in from the left; label turns navy; arrow steps right | Flood 340 ms, colour 280 ms, `cubic-bezier(0.2, 0.7, 0.2, 1)` |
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
  <span class="arcai-btn__label">Liity jäseneksi</span>
</button>

<a class="arcai-btn arcai-btn--quiet" href="/fi/mita-teemme/">
  <span class="arcai-btn__label">Mitä teemme</span>
</a>

<!-- with the arrow, and a check-mark that replaces it when the action succeeds -->
<button class="arcai-btn">
  <span class="arcai-btn__label">Hanki lippusi</span>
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

- Say what happens: "Liity jäseneksi" (Join as a member), "Hae jäsenyyttä" (Apply for membership), "Hanki lippusi" (Get your ticket), "Ilmoittaudu vapaaehtoiseksi" (Sign up as a volunteer). Not "Lähetä", "Klikkaa tästä", "Submit", "Click here".
- 1–3 words, sentence case, no full stop, no exclamation mark. The Finnish and the English page each get their own label.
- The same action keeps the same words everywhere.

## The arrow link

The second action beside a button, and the link of a card, a column or a row: a label followed by the brand arrow. Class `.arcai-go` (`components/web.css`).

| Part | Value |
|---|---|
| Label | Familjen Grotesk 600, the colour of the text around it (navy on white and on the green band, white on navy) |
| Arrow | The brand arrow after the label, 1.3em wide, 0.55em gap |
| Hover and focus | A 2 px line in the label's colour draws under it from the left in 300 ms; the arrow steps 0.25em to the right |
| On the green band | The line is already drawn; the arrow nudges gently |

```html
<div class="arcai-actions">
  <a class="arcai-btn" href="/en/membership/"><span class="arcai-btn__label">Join as a member</span></a>
  <a class="arcai-go" href="/en/partners/">Become a partner</a>
</div>
```

- One button per view; every further action is an arrow link.
- A card or row that is one link is clickable as a whole, and shows the arrow link at its foot as the sign of it.
- **No button that only opens an email.** Where an email address is the page's main contact, set the address itself large on the gradient line in the closing navy band (`.arcai-mail`), with a "Copy address" button under it. In running text an address is a plain link.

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
- Make a button whose only job is to open an email (mailto).
- Use more than one primary button in a view, or a row of three or more buttons.
- Invent other button styles: outline-only buttons, icon-only circles, gradient-filled buttons.
