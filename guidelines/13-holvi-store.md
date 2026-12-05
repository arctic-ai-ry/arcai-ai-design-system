# 13 · The Holvi store

The association's store, holvi.com/shop/arcticai, sells membership fees, event tickets and other products. Holvi draws the page; three pictures are ours: the banner, the logo tile and the product images.

| Picture | Size | File or template |
|---|---|---|
| Banner | 3840 × 700 px | `templates/still/holvi-banner-3840x700.html` |
| Logo tile | Square, 450 px or more | `assets/logo/png/arctic-ai-logo.png` on white |
| Product image | 1200 × 1200 px | `templates/still/holvi-product-1200.html` |

## Step by step: a new product image

The rules for each step are in the sections below.

1. **Choose the kind.** A membership fee, or any product that is not an event: the fee card. An event with a date: the event card. A real thing shown by a photograph: the photo with the overlay, without words.
2. **Choose the words.** A fee: the name in the buyer's words on one or two lines, and the years it covers. An event: the whole date, the event's name, its theme. Nothing else goes in the picture.
3. **Name the file** `holvi-tuotekuva-<product>.png`, in lower case, with hyphens and without ä or ö: `holvi-tuotekuva-henkilojasen.png`, `holvi-tuotekuva-arctic-ai-night-1.png`.
4. **Render it** with your words in the address. The commands of the current series are under "The current series": copy the nearest one and change the words.
5. **Check it** with the "Store product image" checks of `10-checklist.md`. Then render the same address once more at the size of the store's product list, 220 px, and look at that picture:

   ```
   node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Henkilöjäsen&sub=2026–2027" --scale 0.1834 --out check-220.png
   ```

   Every word can be read, and no line runs past the right margin. A line that does is shortened, not shrunk.
6. **Upload** the 1200 px picture as the product's image in the Holvi store.
7. **Write the product's name and description** by "The words of a product".
8. **For an event, pass on the address of the ticket page.** When the product is in the store, give its address to whoever maintains arcai.fi. The button on the event's page ("Hanki lippusi", "Get your ticket") leads there, and it stays switched off until it has the address.
9. **Look at the store** on a computer and on a phone: the new picture stands in the list as one of the series.

## How a product image is built

The store page is already branded by the banner and the logo tile, so **a product image is quiet**. It is one of the cards of arcai.fi: a white pane with a hairline and the gradient line along its top edge. And because Holvi shows it at only **220 px** in the product list, **it has no small print**: every word in it can be read at that size.

| Part | Value | At 220 px |
|---|---|---|
| Size | 1200 × 1200 px, square. Holvi never crops it; it shows it at 220 px in the list and up to 1100 px on the product page | |
| Ground | White `#FEFEFE` | |
| Hairline | Navy at 12%, 0.5u (6 px) inside the edge | 1 px |
| Gradient line | Along the top edge, 1.4u (17 px), blue on the left | 3 px |
| Left margin | 7u (84 px). Everything hangs on it | |
| Name | Familjen Grotesk 700, sentence case, navy, 15u (180 px), line height 1.02, tracking −0.03em | 33 px |
| u | 1% of the width: 12 px | |

The name is set like a card title of arcai.fi, not in Archivo: at a given width its letters are almost twice as tall, which is what a 220 px picture needs.

There are two kinds of product image.

### A fee, or any product that is not an event

```
┌════════════════════════┐  gradient line
│                        │
│  ☑                     │  1 the ticked box, 20u wide
│                        │
│  Henkilöjäsen          │  2 the name, one or two lines, 15u
│  2026–2027             │  3 one line in blue, 15u
│                        │
└────────────────────────┘
```

1. **The ticked box**, top left: `assets/elements/check-mark-boxed.svg`, 20u wide.
2. **The name**: what the product is in the buyer's words, on one or two lines ("Henkilöjäsen", "Opiskelija tai / eläkeläinen").
3. **One line in blue** `#06547F`, in the same size as the name: the years the fee covers ("2026–2027").

### An event

```
┌════════════════════════┐  gradient line
│               ✓        │
│  ┌───────────┐         │  1 the date box, the whole date on one line
│  │ 27.1.2027 │         │
│  └───────────┘         │
│  Arctic AI             │  2 the event's name, one or two lines, 15u
│  Night #1              │
│  First Light           │  3 the theme, blue, 12u
└────────────────────────┘
```

1. **The date box**, top left, widened so that the whole date stands in it on one line: "27.1.2027", Familjen Grotesk 700, 13.5u (`.arcai-date--wide`). The check-mark sits on its top-right corner once the date is confirmed; leave it out until then (`&open`).
2. **The event's name** on one or two lines, 15u.
3. **The theme** in blue, 12u ("First Light").

### For both

- **Nothing is smaller than 12u** (144 px; 26 px in the product list). There is no third line of small text.
- **A line that is too long is shortened, not shrunk.** All product images share the same sizes, so the list reads as one series.
- **Not in the picture:** the logo and the aurora (the page shows them), the price (Holvi shows it), the word "Jäsenmaksu" or "Lippu" (the product's name says it), a web address, a button, a QR code, a description.
- What does not fit in these lines belongs in the product's **name** and **description**, which Holvi shows beside the picture.

Render one with words from the address (`|` starts a new line, `%23` is the # sign):

```
node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Henkilöjäsen&sub=2026–2027" --out holvi-tuotekuva-henkilojasen.png
node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Arctic AI|Night %231&sub=First Light&date=27.1.2027" --out holvi-tuotekuva-arctic-ai-night-1.png
```

### A product shown by a photograph

When the product is a real thing and the picture is a photograph of it, the picture carries **no words**. The photo fills the square, and its lower part gets the photo overlay of the social style: the veil rising from the bottom edge into white, and the logo on the white (`12-social-media.md`).

```
node tools/render-still.mjs "templates/still/social-overlay.html?w=1200&h=1200&photo=my-product.jpg" --out holvi-tuotekuva-my-product.png
```

Or lay `assets/social/overlay-1200x1200.png` over the square photo in any image editor. Keep the product out of the bottom fifth of the photo.

## The banner

Holvi crops the uploaded banner to 3840 × 700 px and then cuts it differently on every screen: a wide screen shows almost all of it, a phone only the middle third, and the store's logo tile covers part of it. So **the banner carries no text and no logo**. It is the aurora on white, as behind the top of arcai.fi: the veils hang from the top edge and fade into the white of the store page.

```
node tools/render-still.mjs templates/still/holvi-banner-3840x700.html --out holvi-banneri-3840x700.png
```

## The words of a product

- **Name:** what it is, then what tells it apart: "Henkilöjäsenen jäsenmaksu 2026–2027", "Arctic AI Night #1 – First Light, lippu 27.1.2027".
- **Description:** the facts as they stand on the product's page on arcai.fi, in the voice of `01-brand-core.md`. For an event: what it is in one sentence; time and place; the price and the member price; that everyone needs a ticket; the programme; a link to the event's page.
- **Member prices:** say that the event is free, or cheaper, for members with the member code they have been given, and that the contact person of a member organisation or of a Node, Hub or Core partner has a code for its people.
- The store is in Finnish. A product that is open to everyone, such as an event, carries the description in English below the Finnish.
- Only confirmed facts. A speaker or a title that is not confirmed is "vahvistetaan myöhemmin", not a guess.

## The current series

The store's five product images come from these commands. To add a product, copy the nearest line and change the words and the file name. When the membership years change, change `sub=` in the four fee lines and render them again.

```
node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Henkilöjäsen&sub=2026–2027" --out holvi-tuotekuva-henkilojasen.png
node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Opiskelija tai|eläkeläinen&sub=2026–2027" --out holvi-tuotekuva-opiskelija-elakelainen.png
node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Pienyritys&sub=2026–2027" --out holvi-tuotekuva-pienyritys.png
node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Yritys tai|yhteisö&sub=2026–2027" --out holvi-tuotekuva-yritys-yhteiso.png
node tools/render-still.mjs "templates/still/holvi-product-1200.html?title=Arctic AI|Night %231&sub=First Light&date=27.1.2027" --out holvi-tuotekuva-arctic-ai-night-1.png
```

The dash between the years is an en dash (–). Add `&open` to an event's address while its date is not confirmed.

## Do not

- Put small text in a product image, or a second line of facts.
- Use the social post's name band, the veil or the logo in a product image that has words.
- Use a dark or night-sky picture as the banner or as a product image.
- Give every product its own look. The series is the brand.
