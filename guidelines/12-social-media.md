# 12 · Social media: LinkedIn and Facebook

The social style, approved by the chair in December 2026. Two pieces for posts: the **social post**, when the picture is made of words, and the **photo overlay**, when it is a photograph. A third piece, the **LinkedIn banner**, is the picture across the top of a profile or of the association's page.

| | Social post | Photo overlay | LinkedIn banner |
|---|---|---|---|
| Template | `templates/still/social-post.html` | `templates/still/social-overlay.html` | `templates/still/linkedin-banner.html` |
| Ready-made | `assets/social/post-base-*.png` (the bare base, without words) | `assets/social/overlay-*.png` (transparent) | `assets/social/linkedin-banner-*.png` (finished, with its words) |
| Example | `examples/social/social-post-1080x1350.png` | `examples/social/overlay-on-photo-example.png` | `templates/still/linkedin-banner.png`, `linkedin-banner.page.png` |

## Step by step: a new post

The rules for each step are in the sections below.

1. **Choose the piece.** A picture made of words (an invitation, an event, a date, news) is the social post. A photograph gets the photo overlay. See "Which piece for which post".
2. **Choose the size.** 1080 × 1350, unless the channel or a link needs another ("Sizes").
3. **Write the words, or choose the photo.** For a post: a Finnish title of two to four words on one to three lines, and one English line or none. For a photo: a real picture of real people or a real event, with nothing important in its bottom fifth.
4. **Make the picture.** With the tools: the commands under "The social post" and "The photo overlay". Without them: the ready-made PNGs of `assets/social/` in Canva, Google Slides or any image editor, as told in the same sections.
5. **Check it** with the "Social image" checks of `10-checklist.md`. Then look at it as small as a phone shows it: every word can be read, and the title is as large as in the example. A title that came out smaller has a line that is too long: shorten it.
6. **Write the alt text.** It repeats the words in the picture. For a photograph it says what the photo shows.
7. **Write the caption** ("Captions"): what, when, where and what it costs, Finnish first, and the address arcai.fi.
8. **Post it:** the picture, its alt text and the caption together.

## Sizes

| Size | Use |
|---|---|
| **1080 × 1350** (4:5) | The default for a single picture on LinkedIn and Facebook: it takes the most room on a phone |
| 1080 × 1080 | Square, when a channel or a tool needs it |
| 1200 × 627 | A picture that travels with a link |

Give the size in the address: `?w=1080&h=1080`, `?w=1200&h=627`. Export PNG, sRGB; `--scale 2` gives a sharper file.

## The social post

One message in the middle of a white picture.

```
┌──────────────────────────────┐
│══════════════════════════════│  gradient line
│   Arctic AI Association ry   │  the name band
│══════════════════════════════│  gradient line
│                              │
│            LIITY             │  title: Finnish, Archivo,
│         JÄSENEKSI ✓          │  ends in the check-mark
│                              │
│  Become a member · arcai.fi  │  one English line, blue
│                              │
│~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~│  aurora veil rising to the right
│                       [logo] │  logo on white, bottom right
└──────────────────────────────┘
```

**Head: the name band.** The association's official name, written in full, between two gradient lines. The upper line is the line on the top edge of arcai.fi; the same line closes the band under the name. Class `.arcai-nameband`.

| Measure | Value | On a 1080 px picture |
|---|---|---|
| Each gradient line | 0.6u | 6.5 px |
| Name | Familjen Grotesk 600, navy, 6u, centred | 65 px |
| Space between the two lines | 11.4u | 123 px |

**Middle: the message.** The title is Finnish: one to three Archivo lines that end in the check-mark, 13.5u on the portrait size (12u square, 9.6u landscape), shrunk if a line is too long. Under it stands one English line in blue, Familjen Grotesk 600, 4.5u (`.arcai-subtitle`). Title and subtitle stand in the middle of the white between the name band and the veil. Everything is centred.

**Foot.** An aurora veil rises from the bottom edge into white, lower on the left and higher on the right, and the logo stands on that white in the bottom-right corner. It is the same foot as the photo overlay.

Rules:

- **One message.** A title of two to four words, and at most one more line. What does not fit goes in the caption of the post.
- **Finnish is the title, English the subtitle.** This is the one place where two languages share a layout. Leave the English line out when it adds nothing. A picture for an English-only channel may carry an English title and no subtitle.
- **Nothing smaller than 4u** (43 px on a 1080 px picture), so it reads on a phone.
- **No facets, no bands, no buttons, no QR codes.** The address is `arcai.fi`, in the subtitle or in the caption.
- **The veil appears once**, at the foot. Do not add a second one at the top: the top belongs to the name band.
- Write alt text that repeats the words in the picture.

Make one with words from the address, or edit the template:

```
node tools/render-still.mjs "templates/still/social-post.html?title=Tule|mukaan&sub=Join us · arcai.fi" --scale 2 --out post.png
node tools/render-still.mjs "templates/still/social-post.html?w=1080&h=1080&title=Tule|mukaan&sub=Join us · arcai.fi" --scale 2 --out post-square.png
```

`|` starts a new line in the title. An empty `&sub=` leaves the English line out.

**Without the tools:** open `assets/social/post-base-1080x1350.png` (or the square or the link size) in Canva, Google Slides or any image editor and add the words yourself: the title in Archivo Expanded Black, capitals, navy, centred, with `assets/elements/check-mark.svg` after the last word; the English line in Familjen Grotesk 600, blue `#06547F`. Keep both in the middle of the white. In Canva or Google Slides, set the page to the picture's size in pixels, let the base fill the whole page, and download the page as a PNG.

## The photo overlay

A transparent layer for a photograph: the veil rises from the bottom edge into white and the logo stands on the white, bottom right. The rest of the photo is untouched.

- **A photo gets this layer and nothing else.** No title on top of the photo, no name band, no facets, no bands, no filters.
- Keep faces and anything important out of the **bottom fifth** of the photo: that is where the veil and the logo go.
- Real people and real events. No stock imagery, no AI-generated people.
- What the photo shows is told in the caption of the post.

**In Canva, Google Slides or any image editor:** put the photo on the page, put the overlay PNG of the same proportions on top and stretch it to the full size of the photo.

**With the script** (it crops the photo to the size and writes the finished picture):

```
node tools/render-still.mjs "templates/still/social-overlay.html?photo=my-photo.jpg" --out my-post.png
node tools/render-still.mjs "templates/still/social-overlay.html?w=1080&h=1080&photo=my-photo.jpg" --out my-post-square.png
```

Give the photo's path relative to the template, or as a full `file:///` address. Add `&pos=50%2030%` to choose which part of the photo is kept when it is cropped (here: centre, 30% from the top).

## The LinkedIn banner

The picture across the top of a LinkedIn profile, or of the association's LinkedIn page. It is the social post in a wide, low format, and it is finished as it is: everyone uses the same file.

| | Profile | Page |
|---|---|---|
| For | The background picture of a person's own profile | The cover image of the association's LinkedIn page |
| Size LinkedIn asks for | 1584 × 396 px | 1512 × 256 px |
| Ready-made, twice that size | `assets/social/linkedin-banner-profile-1584x396.png` | `assets/social/linkedin-banner-page-1512x256.png` |
| Title | Two lines | One line |
| Logo | To the right of the title, on white | None: LinkedIn shows the page's own logo beside the picture |

```
┌──────────────────────────────────────────────────────────┐
│══════════════════════════════════════════════════════════│  gradient line
│                       ARCTIC                             │  title: the tagline, Archivo,
│                   INTELLIGENCE ✓               [logo]    │  ends in the check-mark
│        Connecting people and ideas · arcai.fi            │  one line, blue
│  ( )                                                     │  ( ) = the profile picture or
│~~( )~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~│  the page's logo, laid on by LinkedIn
└──────────────────────────────────────────────────────────┘
```

- **Top:** the gradient line of arcai.fi, alone. The name band does not fit a picture this low.
- **Middle:** the tagline as the title, "Arctic intelligence", ending in the check-mark. Under it one line in blue: "Connecting people and ideas · arcai.fi". The tagline is in English on Finnish material too, so there is one banner for both languages.
- **Foot:** the veil, low and rising to the right. On the profile size the logo stands above it, beside the title.
- **The bottom-left corner stays empty.** LinkedIn lays the profile picture, or the page's logo, over it. No words and no logo in the left quarter of the picture.
- **On the page size the words stand in the middle,** because LinkedIn may trim the sides of a cover image on a small screen.
- Measures come from the height of the picture: u = 3% of the height.

**To use it:** upload the ready-made file as the background picture of your profile, or as the cover image of the page, and leave LinkedIn's own crop as it is. Then look at the profile or the page on a phone as well: every word is clear of the profile picture or the logo.

Render it again only when the tagline or the address changes:

```
node tools/render-still.mjs "templates/still/linkedin-banner.html?k=profile" --scale 2 --out assets/social/linkedin-banner-profile-1584x396.png
node tools/render-still.mjs "templates/still/linkedin-banner.html?k=page" --scale 2 --out assets/social/linkedin-banner-page-1512x256.png
```

## Which piece for which post

| The post | Use |
|---|---|
| An invitation, an event, a date, a piece of news | The social post |
| A photo from an event, of people, of a place | The photo overlay |
| The picture across the top of a LinkedIn profile or of the association's page | The LinkedIn banner |
| A link to a page of arcai.fi | The social post at 1200 × 627, or let the page's own preview show |
| A story or a vertical video cover | `templates/still/social-story-1080x1920.html` and the motion templates (`06-still-media.md`, `07-motion.md`) |
| A campaign that repeats a printed poster | The poster's own look, from `templates/still/` |

## Captions

- The voice of `01-brand-core.md`: warm, plain, concrete. Say what, when, where and what it costs.
- A post may carry Finnish first and English after it.
- Only confirmed facts, as they stand on arcai.fi. A plan is told as a plan.
- No emoji in the picture; sparingly, if at all, in the caption.

## Do not

- Put a title on a photograph, or the name band on a photograph.
- Use a dark or night-sky picture, or a photograph of northern lights.
- Shrink text to make more fit.
- Put words or the logo in the bottom-left corner of a LinkedIn banner, or make a banner of one's own in place of the ready-made file.
- Redraw the logo, the check-mark or the veil. Use the files and the templates.
