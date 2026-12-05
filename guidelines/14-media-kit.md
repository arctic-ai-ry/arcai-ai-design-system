# 14 · The media kit

The association's background paper for the press: seven A4 pages, as one PDF in Finnish and one in English, and as a page of arcai.fi in both languages. It is a brochure (`06-still-media.md`): the cover and the closing page stand on the brochure cover background, and the five pages between them are white.

| Piece | Source | Finished file |
|---|---|---|
| Media kit, Finnish | `templates/media-kit/media-kit.html` | `Arctic AI Association ry – mediapaketti YYYY-MM FI.pdf` |
| Media kit, English | The same file, rendered with `--lang en` | `Arctic AI Association ry – media kit YYYY-MM EN.pdf` |
| Media kit on the website | A copy of the same file, which the website builds into two pages | `arcai.fi/fi/mediapaketti/`, `arcai.fi/en/media-kit/` |
| Arctic AI Alliance picture | `templates/media-kit/alliance-picture.html` | `arctic-ai-alliance-fi.png`, `arctic-ai-alliance-en.png`, and both as `.jpg` |

`YYYY-MM` is the month on the cover: `2026-12` for December 2026. The dash in the file name is an en dash (–), as in the kit's title.

## The pages

| Page | Holds | Update it when |
|---|---|---|
| 1 Cover | The title, one sentence, the month | Every time: the month |
| 2 In brief | The short and the longer description; AI literacy in three parts | The descriptions on arcai.fi change |
| 3 Key facts | Name, mission, founder, board, numbers, who can join, funding; how we work | The board, a number or another fact changes |
| 4 Activities and dates | Every activity with its status label; the coming dates | An activity starts, gets another status or ends; an event is set, moved or over |
| 5 Arctic AI Alliance | What it is, whom we look for, how to join; the graph | The Alliance page of arcai.fi changes |
| 6 Brand | Logo versions, colours, typefaces, the name | The brand changes |
| 7 Closing page | The media contact, the addresses, the channels | A contact or a channel changes |

Update the kit when it no longer says what arcai.fi and the association's media information say. One changed fact is reason enough.

## The rules of the kit

- **Two sources, nothing else.** Every fact stands on arcai.fi or in the association's media information: the facts the association has confirmed for the press. A fact from anywhere else does not go in.
- **No amounts of money.** No membership fees and no ticket prices. The kit may say that something is free; it gives no sums.
- **Partners are not named,** not even as a venue. A place is given by its street address: "Isokatu 56, Oulu".
- **Only confirmed facts.** A plan is told as a plan, with its condition. Every activity carries the status label it has on the What we do page of arcai.fi.
- **Finnish and English are separate versions:** two PDFs, never two languages in one.
- **The brochure cover background stands on the cover and on the closing page only.** Every page between them is white.
- **Change what has changed.** The rest of the text is approved as it stands: do not reword it.

## Step by step: an updated kit

1. **List what has changed,** and where each change stands: the page of arcai.fi, or the media information. A change without a source does not go in.
2. **Open `templates/media-kit/media-kit.html`.** Both languages are in this one file, side by side: `<span lang="fi">…</span><span lang="en">…</span>`. Change both in the same edit. Text outside the spans (names, addresses, the business ID) is shared by both versions.
3. **Take each wording from its own language.** Finnish from the Finnish pages of arcai.fi, English from the English pages. Do not translate one from the other.
4. **Set the status labels** on pages 4 and 5 as they are on arcai.fi: the number in `style="--v:4"` and the word in both languages.

   | Label | `--v` | Finnish |
   |---|---|---|
   | Running | 5 | Käynnissä |
   | Starting | 4 | Alkamassa |
   | In preparation | 3 | Valmisteilla |
   | Planned | 2 | Suunnitteilla |
   | Blueprint | 1 | Luonnos |

5. **Set the month** on the cover, in both languages ("joulukuu 2026", "December 2026"). Give a number with the day it was counted, as on page 3.
6. **Render both PDFs** from the root of the design system, with the month in the file names:

   ```
   node tools/render-still.mjs templates/media-kit/media-kit.html --out "Arctic AI Association ry – mediapaketti 2026-12 FI.pdf"
   node tools/render-still.mjs templates/media-kit/media-kit.html --lang en --out "Arctic AI Association ry – media kit 2026-12 EN.pdf"
   ```

7. **Check both PDFs** page by page, with the list below.
8. **If page 5 changed, change the Alliance picture too** (below).
9. **Re-render the previews** that stand beside the source:

   ```
   node tools/render-still.mjs templates/media-kit/media-kit.html --out templates/media-kit/media-kit.png
   node tools/render-still.mjs templates/media-kit/media-kit.html --lang en --out templates/media-kit/media-kit.en.png
   ```

10. **Put the kit in use.** The finished PDFs replace the old ones in the association's media bank folder in Google Drive, so that the folder holds one kit in each language. Save the changed source in the design system.
11. **Bring the change to arcai.fi.** The kit is also a page of the website in both languages, `arcai.fi/fi/mediapaketti/` and `arcai.fi/en/media-kit/`, linked from the "Contact and media" page. The pages are the same document as the PDFs: the website builds them from a copy of this template. When the PDFs are approved, run this in the website's repository, `arctic-ai-ry.github.io` in the same GitHub organisation:

    ```
    node scripts/sync-media-kit.mjs <path to the design system>
    ```

    It copies `templates/media-kit/media-kit.html`, `templates/media-kit/alliance-net.js`, `tokens/tokens.css`, `components/arcai.css`, `components/brochure.css` and the logo and check-mark files they use into the site's `src/media-kit/`. Then build the site, look at both pages, and commit. The pages change on arcai.fi when the website is next published.

## Keep the file fit for the website

The website builds its two pages from copies of `media-kit.html` and of the files it uses. So in `media-kit.html`:

- Keep the links to the design system as relative paths of these forms: `../../tokens/…`, `../../components/…`, `../../assets/logo/…`, `../../assets/elements/…`.
- Keep `alliance-net.js` beside the file.
- Keep the two languages as `<span lang="fi">` and `<span lang="en">` pairs.

## What to check in the PDF

- **Seven pages** in each PDF.
- **Nothing is cut off.** A page does not grow: text that does not fit is cut at the bottom edge, or runs into the foot line. Look at the end of every page. Where it is tight, shorten the text; do not shrink the type.
- **Both languages say the same:** the same facts, numbers and dates on the same pages. No English left in the Finnish kit and no Finnish in the English one, apart from names, addresses and the tagline.
- **The fonts are in.** The cover title stands in the wide, heavy Archivo. If it does not, the fonts did not load: the templates need a network connection. Render again.
- **No sum of money and no partner's name.** Search each PDF for "€" and "euro".
- **Every status label** is the one on arcai.fi today.
- **The month** on the cover is the month in the file name.
- **The cover and the closing page** stand on the dark background with the negative logo. Pages 2–6 are white, start with the gradient line and carry their page number in the foot.

## The Arctic AI Alliance picture

The Alliance in one picture, in the bands look. It belongs to the media material. Its words come from the Alliance page of arcai.fi, as do those of page 5 of the kit: when that page changes, change both files. The graph is drawn by `templates/media-kit/alliance-net.js`, for the picture and for page 5 alike; its seven labels are the `labels` list at the end of each HTML file.

Render both languages at 2800 × 2100 px:

```
node tools/render-still.mjs templates/media-kit/alliance-picture.html --scale 2 --out arctic-ai-alliance-fi.png
node tools/render-still.mjs templates/media-kit/alliance-picture.html --lang en --scale 2 --out arctic-ai-alliance-en.png
```

The picture is handed out as PNG and as JPG. Make the JPG from the PNG at the same size, in any image editor or with ffmpeg:

```
ffmpeg -i arctic-ai-alliance-fi.png -q:v 2 arctic-ai-alliance-fi.jpg
ffmpeg -i arctic-ai-alliance-en.png -q:v 2 arctic-ai-alliance-en.jpg
```

Check that every label of the graph is whole and stands clear of the others, that the status label is the Alliance's label on arcai.fi, and that each picture is in one language. The four files replace the old ones in the media bank folder. Then re-render the previews:

```
node tools/render-still.mjs templates/media-kit/alliance-picture.html --out templates/media-kit/alliance-picture.png
node tools/render-still.mjs templates/media-kit/alliance-picture.html --lang en --out templates/media-kit/alliance-picture.en.png
```

## Do not

- Add a fee, a price or any other sum.
- Name a partner, or give a venue by a partner's name.
- Tell a plan as decided, or leave an activity without its status label.
- Use the cover background on a page between the cover and the closing page.
- Render one language and leave the other as it was.
- Leave the pages on arcai.fi behind: they are the same document as the PDFs.
- Rewrite text that has not changed.
