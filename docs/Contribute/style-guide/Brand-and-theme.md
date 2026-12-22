# Brand and theme

This page covers the visual side of the docs: the colors, fonts, logos, and homepage pattern. The writing guidelines elsewhere in this guide cover *what* you write; this page covers *how the site looks* so new pages stay consistent with the rest.

Most of the theme is handled for you. You rarely need to touch colors or fonts in a page — write normal Markdown and it inherits the look. Reach for this page when you're building a landing page, adding custom HTML, or changing the theme itself.

## Where the theme lives

Two stylesheets load, in order:

- `docs/stylesheets/extra.css` — the original customizations.
- `docs/stylesheets/fr-style.css` — the current "fusion-reactor.com" theme. It loads second, so its colors and type win.

Both are listed under `extra_css` in `mkdocs.yml`. The colors are defined once as CSS variables (design tokens) near the top of `fr-style.css`, split by color scheme (`default` for light, `slate` for dark). Change a value there and it updates everywhere — don't hard-code a hex value in a page.

## Colors

The palette comes from fusion-reactor.com. Use the token (the `--fr-*` variable), not the raw hex, if you ever need a color in custom HTML.

| Token | Hex | Use it for |
|---|---|---|
| `--fr-navy` | `#045089` | Headings, primary links, the footer, strong accents |
| `--fr-blue` | `#2599CC` | Interactive accents, hover states, active underlines |
| `--fr-sky` | `#6EC1E4` | Lighter accent, dark-mode links |
| `--fr-sky-soft` | `#BFE6F7` | Soft fills and eyebrow labels on dark panels |
| `--fr-orange` | `#FE7A26` | Primary call-to-action buttons only — use sparingly |
| `--fr-ink` | `#181D27` | Body text |
| `--fr-grey` | `#4B5563` | Muted/secondary text |
| `--fr-tint` / `--fr-tint-2` | `#F3F9FD` / `#E6F4FB` | Page tints, soft card backgrounds |

Orange is the loudest color in the set. Keep it for the single most important action on a page (a "Explore OpsPilot" or "Open the guide" button), not for ordinary links.

## Typography

Set in `mkdocs.yml` under `theme.font`:

- **Poppins** — all headings and body text.
- **JetBrains Mono** — code, and the small uppercase eyebrow labels.

You don't set fonts in a page; headings and text pick these up automatically.

## Logos

The atom mark ships in two files in `docs/images/`:

- `FRAtom_White.svg` — the default logo, for dark backgrounds (the mobile nav drawer, the footer).
- `FRAtom_Blue.svg` — used on the white header, where the white version would disappear. The theme swaps to this automatically in light mode; you don't need to do anything.

In the nav drawer the mark is faded back so it reads as a quiet watermark rather than a focal point. If you add a logo anywhere custom, keep the white mark on dark and the blue mark on light.

## The homepage

The homepage (`docs/index.md`) is a custom landing page, not a normal doc. It has two moving parts:

- **Layout** — plain HTML using classes that start with `frh-`, styled at the bottom of `fr-style.css`. Keep that prefix if you add to it.
- **The stack + goal picker** — the interactive "What are you working on today?" panel. Its logic is in `docs/javascripts/fr-home.js`. To change where a goal sends people, edit the `GOALS` list in that file; each goal points to one guide, and a goal can send a different guide per stack. You don't edit the picker's HTML to re-point a link — just the destinations in the JavaScript.

When you add or move a page the homepage links to, update the matching path in `fr-home.js` (and the static cards in `index.md`). These are absolute links, so MkDocs won't warn you if one breaks — check them by hand.

## Navigation labels

Top-level nav sections use **sentence case** ("Get started", "Admin & data"), not all-caps. This follows the rule in [Capitalization](Language-and-grammar/Capitalization.md): avoid all-uppercase, and use sentence case for titles. The sidebar renders section headers in small caps as a *styling* choice, but the label you write in `mkdocs.yml` should always be sentence case.
