# 11 · Web pages

The look of arcai.fi since December 2026. Components: `components/web.css`, with `tokens/tokens.css`, `components/arcai.css`, `components/buttons.css` and `components/aurora.js`. The website's own code is the reference: when a rule here and the site disagree, the site wins and this file is corrected.

What we are after: calm and clear, people first, short sections with room around them, and one look on every page.

## The page from top to bottom

| Part | How it looks |
|---|---|
| **Ground** | White. The aurora veils are fixed behind the window, behind the top of the page (`ArcaiAurora.mount('#aurora', { fixed: true })`). They do not scroll with the content and never sit inside a section or a card |
| **Header** | White, with the gradient line on its top edge. Logo on the left, the menu, and the one button ("Join as a member") on the right |
| **Menu** | Every top item is a plain link. No dropdowns. Inside a section that has sub-pages, a second row under the header lists that section's pages |
| **Page opening** | The Archivo title ending in the check-mark, up to 5.5rem, shrinking so its longest line always fits. A long title continues under it in Familjen Grotesk (`.arcai-title-sub`). Then, where the page has them: a status label, one lead sentence, a date box with the facts of an event, one button and arrow links |
| **Sections** | A heading in Familjen Grotesk 700, one to three short lines, a link. Space above a section: `clamp(3.5rem, 8vw, 6.5rem)` |
| **Navy band** | The sections that matter most sit on a navy band: a heading and text on one side, the ticked list on the other |
| **Green band** | One per page: the page's highlight, with a heading, a line or two and an arrow link. It starts at the left edge of the window, ends in the slanted cut and never reaches the right edge |
| **Closing band** | Navy. The invitation and the button, or the page's main email address in large type on the gradient line |
| **Footer** | White with a hairline above it. Name, business ID and tagline; contact; channels with their icons; links |

## Building blocks

| Block | Class | Use |
|---|---|---|
| Status label | `.arcai-status` | How far along an activity is (`05-graphic-elements.md`) |
| Button | `.arcai-btn` | The one main action of a view (`08-buttons.md`) |
| Arrow link | `.arcai-go` | Every other action; the link of a card, column or row |
| Card | `.arcai-pane` in `.arcai-cards` | A white pane with a hairline. On hover and focus the gradient line draws in along its top edge |
| Date box | `.arcai-date` | The date of an event, in a card or in the page opening |
| Open columns | `.arcai-cols` | Two or three items side by side, divided by a line, no boxes |
| Rows | `.arcai-rows` | A list where each row is one item, often one link |
| Numbered steps | `.arcai-steps` | How something works, in three to five steps. Outlined number boxes |
| Table | `.arcai-tbl` | Fees, levels, facts. Thin navy rules, no filled cells |
| Programme | `.arcai-sched` | The timetable of an event |
| Timeline | `.arcai-tline` | A few points in time |
| Ticked list on navy | `.arcai-ticklist` with `.arcai-tickbox` | The large list of a navy band |
| Check-mark list | `.arcai-ticks` | Lists on white |
| Tag | `.arcai-tag`, `.arcai-tag--quiet` | The labels of blog posts |
| Quote | `.arcai-quote` | One sentence set apart, with a teal line on its left |
| Initials tile | `.arcai-avatar` | A person without a photo: initials on a navy tile with one facet-cut corner |
| Large address | `.arcai-mail` | The page's main email address in the closing navy band |

## Rules

1. **Cards always carry a hairline** (navy at 12%). No shadows.
2. **No boxes in section after section.** A page alternates: cards in one section, open columns in the next, rows in the third. Three groups of boxes in a row is one too many.
3. **On navy, a list is the ticked list.** Never white boxes on navy.
4. **Green once per page.** The green band is the only large area of flare green; the closing band is navy.
5. **One button per view.** Further actions are arrow links.
6. **No button that only opens an email.** A main contact address is set large on the gradient line, with a "Copy address" button.
7. **Status labels are honest.** Every activity that is not simply running says how far along it is.
8. **The aurora stays behind the window.** No veils behind single cards or sections.
9. **Logos in the menu of channels:** Discord, WhatsApp, LinkedIn, Facebook and GitHub links carry their own icons.
10. **A missing address shows.** A button whose address is not known yet is drawn switched off, never hidden and never linked to nowhere.

## The gradient line on a web page

It still marks the top edge of things. On a web page it also answers the pointer:

| Where | How |
|---|---|
| Top of the page | 4 px across the header's top edge. It wipes in from the left when the page opens |
| Card, row | 4 px along the top edge, drawn in from the left in 500 ms on hover and keyboard focus |
| Button | 4 px along the bottom edge, always |
| Large email address | 4 px under the address in the closing navy band; 8 px on hover |

Not as a divider between sections, and not under headings.

## Figures

Diagrams are drawn with navy hairlines and dots in the gradient line's colours, around the logo where the association is the hub (the Alliance figure). Dashed links turn solid for the group that comes forward. Labels in Familjen Grotesk 600. No icons of robots or brains, no boxes with drop shadows, nothing on a strict circle or grid.

## Motion

The rules of `07-motion.md` hold. On the website: the title's lines rise and the check-mark strikes; the navy band wipes in and its boxes are ticked one by one; the green band slides in from the left, slanted end leading; the arrow of its link keeps nudging. Everything else is simply there. With `prefers-reduced-motion` nothing travels.

## Do not

- Add dropdown menus, carousels, pop-ups or cookie walls that cover the page.
- Round a corner, or lift a card with a shadow.
- Put text on the aurora without the white ground under it, or tint the page.
- Use Archivo for section headings, cards, the menu or buttons.
- Fill the page with stock photos of people, or with decoration between the short sections. The white is meant.
