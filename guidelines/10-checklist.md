# 10 · Checklist before publishing

Go through this for every piece. If an answer is "no", fix it or say so in your hand-over note.

## Every piece

- [ ] **Logo** is the original file, top-left, unstretched, with clear space around it; the right version for its background.
- [ ] **Colours** are only navy `#013047`, blue `#06547F`, teal `#17B588`, flare green `#1EFD6E`, white `#FEFEFE`. No black, no grey.
- [ ] **Background is white.** Navy and green appear only as bands. The one dark ground is the brochure cover background, on a cover or a closing page.
- [ ] **Title** is Archivo 900 at width 125%, uppercase, left-aligned, 2–4 words, and ends with the check-mark on the baseline.
- [ ] **All other text** is Familjen Grotesk (400–700). No third font, no italics.
- [ ] **Text colours** pass: navy or blue on white, white on navy, navy on green. No green or teal text on white.
- [ ] **Nothing is rounded, shadowed, glowing or 3D.**
- [ ] **Graphics are the real files:** check-mark, arrow, facets. Not redrawn, recoloured, mirrored or rotated.
- [ ] **Facets are in the corners**, never under text, at least one margin away from any letter.
- [ ] **One look:** facets or bands, not both. Social pictures use the social style; the store's product images are quiet cards.
- [ ] **Gradient line**, if used: horizontal, blue on the left, on the top edge of the content or of an image, full width, one per page, and not on a piece that has facets or bands.
- [ ] **One call to action:** the green band, or an Archivo call to action with a QR code or the address. Not two of them.
- [ ] **No buttons** in print, social images or video. Buttons are only for things that can be clicked.
- [ ] **Word count:** title, one or two sentences, at most five short bullets per list, one call to action.
- [ ] **Smallest text** is at least 4u (24 pt on A4, 43 px on a 1080 px image).
- [ ] **Name** is "Arctic AI Association ry" on first mention, then "Arctic AI"; the address is `arcai.fi`.
- [ ] **One language** per piece; the Finnish and the English version are separate files. Only the social post carries a Finnish title with one English line under it.
- [ ] **Voice:** warm, plain and concrete. No superlatives, no buzzwords, no sales talk; at most one exclamation mark, in an invitation.
- [ ] **Wording is the website's:** names, descriptions and calls to action as in `01-brand-core.md`. Nothing from material older than the December 2026 website. No "ecosystem": it is the Arctic AI Alliance.
- [ ] **Status is honest:** an activity that is not running carries its status label, with the word written out, and is told as a plan.
- [ ] **Every fact is confirmed:** dates, places, names, partners, numbers. Nothing invented.
- [ ] **No placeholders left:** QR code, links, dates, `[DRAFT …]` notes.
- [ ] **Three-second test:** someone who has never seen it understands who it is from and what to do.

## Print

- [ ] Logo and text are at least 9 mm from the paper edge.
- [ ] Exported as PDF at 100% size; fonts embedded.
- [ ] QR code tested with a phone at printed size.
- [ ] A test print checked for banding in the navy band and for how the green prints.

## Social image

- [ ] Exact pixel size for the format; PNG; sRGB.
- [ ] Vertical formats: logo and text between y = 250 and y = 1580.
- [ ] Alt text written, repeating the words in the image.
- [ ] No QR code.
- [ ] LinkedIn and Facebook: the social post (name band, Finnish title with the check-mark, one English line, the veil and the logo at the foot) or the photo overlay. No title on a photograph.
- [ ] Smallest text 4u; the veil appears once, at the foot.
- [ ] LinkedIn banner: the ready-made file for the profile or for the page, uploaded as it is; nothing in its bottom-left corner.

## Store product image

- [ ] 1200 × 1200 px; white pane, hairline, gradient line on the top edge.
- [ ] A fee: ticked box, name, the years in blue. An event: the wide date box, name, the theme in blue.
- [ ] Nothing smaller than 12u; no logo, no aurora, no price, no small print.
- [ ] Looked at in 220 px: every word can be read.

## Brochure cover

- [ ] The brochure cover background only on the cover and the closing page; inside pages are white.
- [ ] Negative logo, white text, on-navy check-mark. No facets, bands or gradient line on it.

## Media kit

- [ ] Every fact stands on arcai.fi or in the association's media information. No sum of money, no partner's name.
- [ ] Every activity carries the status label it has on arcai.fi.
- [ ] The Finnish and the English PDF have seven pages each and say the same; nothing is cut off at the foot of a page.
- [ ] The month on the cover is the month in the file name.
- [ ] The kit's pages on arcai.fi say the same as the PDFs.

## Animation and video

- [ ] First and last frames are white with the logo; no dark frames.
- [ ] Only the presets from `components/motion.js`; `snap` easing; one entrance at a time.
- [ ] Nothing bounces, spins or keeps moving after landing (except the aurora and the arrow).
- [ ] The complete layout holds for at least 2.5 s.
- [ ] Works without sound. Captions if there is speech.
- [ ] Loop has no visible jump.
- [ ] Cover frame chosen from the hold, not the first frame.
- [ ] MP4 (H.264), 30 fps, the right size for the platform.

## Web

- [ ] Text contrast at least 4.5:1; focus is visible on every interactive element.
- [ ] Buttons are the `.arcai-btn` component, unmodified; one primary per view; touch targets at least 44 × 44 px. Other actions are arrow links. No button that only opens an email.
- [ ] Cards have the hairline; no boxes in section after section; no white boxes on navy; green once per page.
- [ ] No dropdown menus.
- [ ] `prefers-reduced-motion` respected: no animation, aurora as a still.
- [ ] Works at 360 px width; the title scales down rather than wrapping mid-word.
- [ ] The aurora is fixed behind the window, on white, and does not reduce legibility.

## Hand-over note

When you deliver, say in two or three lines:

1. Which template and which look you used.
2. Anything you changed from the system, and why.
3. Anything that is still a placeholder or needs a human decision.
