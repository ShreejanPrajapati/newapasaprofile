# Design system

Tokens live in `src/styles/globals.css`. Tailwind's default palette and radii are switched off, so only the colours below exist as utilities.

## Idea

The site should read like a printed cultural journal: warm paper, a classical serif, generous margins and the photographs. The palette is named after what a Newa house and its books are made of.

One element is allowed to be memorable. The lead picture of a page sits between two lines that run past its sides, as the lintel and sill do on a Newa window (`.window`). Use it once per page. There are no gradients, shadows, rounded corners, patterns or decorative icons.

## Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `paper` | `#faf7ef` | Page background | |
| `parchment` | `#f0eadc` | Alternate sections | |
| `field` | `#fffdf8` | Form inputs, logo plates | |
| `timber` | `#2b2019` | Featured work, film pages, footer | |
| `ink` | `#26211c` | Text | 14.9:1 on paper |
| `ink-soft` | `#62594e` | Secondary text | 6.4:1 on paper, 5.7:1 on parchment |
| `ink-invert` | `#f5efe3` | Text on timber | 13.9:1 |
| `ink-invert-soft` | `#c3b6a5` | Secondary text on timber | 8.0:1 |
| `brick` / `brick-dark` | `#8f3a29` / `#6f2b1e` | Primary button, current item, errors, links in prose | 7.0:1 on paper |
| `line` / `line-strong` | `#ddd4c3` / `#877b6b` | Rules / input borders | input border 3.9:1 |
| `timber-line` | `#4d3f34` | Rules on timber | |

Keep brick for action, state and the window lines.

## Typography

| Role | Font | Notes |
|---|---|---|
| Headings | Tiro Devanagari Hindi | One weight. Covers Latin and Devanagari, so mixed titles match. Never bold it |
| Body, navigation, forms | Mukta 400, 500, 600 | Covers Latin and Devanagari |
| Emphasis in articles | Tiro italic | Mukta has no italic; not preloaded |

| Token | Size | Use |
|---|---|---|
| `text-display` | 40 to 72 px, fluid | Page h1 |
| `text-title` | 32 to 50 px | Section headings, article and film h1 |
| `text-heading` | 26 to 34 px | Sub-sections, lead cards |
| `text-subhead` | 22 px | Card titles, tagline |
| `text-lede` | 19 to 21 px | Introductions |
| Body | 17 px / 1.65 | General text |
| `.prose` | 18 px / 1.75 | Long reading |
| `text-meta` | 15 px | Dates, categories, captions |

Pass titles through `textLang()` and set `lang`: Devanagari then gets a 1.4 line height, and screen readers switch language.

## Layout and spacing

- Sections use `py-section`, 72 to 120 px. Smaller gaps use Tailwind's 4 px scale.
- `Container`: `page` 1312 px, `film` 1088 px, `reading` 832 px. Text measure is 680 px (`max-w-measure`).
- Page openings and calls to action are centred, like a title page. Everything else aligns left.

## Breakpoints

| Name | From | What changes |
|---|---|---|
| base | 320 px | One column, full-screen menu, filters scroll sideways |
| `sm` | 640 px | Two-column grids |
| `md` | 768 px | Portrait article cover beside its title |
| `lg` | 1024 px | Desktop navigation, three-column grids, sticky contents list |

## Components

| Component | Use |
|---|---|
| `ButtonLink` | One primary button per group; use `.link` for the second action |
| `CmsImage`, `Caption` | Every Sanity image. Natural proportions by default; `ratio` crops around the editor's hotspot |
| `PageHeader` | Centred page opening |
| `SectionHeading`, `CallToAction`, `EmptyState` | Section furniture. Empty states speak to visitors, never to editors |
| `FilterLinks`, `SearchForm`, `Pagination` | List pages. All state is in the URL and works without JavaScript |
| `ProjectCard`, `ArticleCard`, `CollaborationCard` | No box or border. One link per card, stretched over it with `.card-link` |
| `VideoEmbed` | Still image with a Play button; YouTube loads on click |

Put `on-dark` on any timber section so focus rings and window lines turn light.

## Motion

CSS only, no library.

| Motion | Where |
|---|---|
| 250 ms colour change | Links, buttons, navigation |
| Picture scales to 1.02 | Cards, on hover |
| Part-fade, 400 ms | New page (`template.tsx`) |
| Lines drawn from the centre, 900 ms | `.window` |
| Fade and 16 px rise, tied to scroll | `.reveal`, on sections below the first screen |
| Header rule appears, logo settles | First 80 px of scroll |

Scroll-driven effects sit behind `@supports`; other browsers show the finished page. `prefers-reduced-motion` turns all of it off. Never put `.reveal` on content visible at load.
