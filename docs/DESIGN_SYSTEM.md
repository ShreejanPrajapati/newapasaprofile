# Design system

Tokens live in `src/styles/globals.css`. Tailwind's default palette is switched off, so only the colours below exist as utilities.

## Idea

The palette comes from the Newa Pasa logo and the haku patasi, the black sari with a red border. Black sections end in a solid red edge; everything else is white paper, large type and photographs. There are no gradients, shadows, rounded cards or decorative icons.

## Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `haku` | `#141211` | Hero, page headers, films, footer | |
| `paper` | `#ffffff` | Page background | |
| `tint` | `#f3f2f1` | Alternate sections | |
| `ink` | `#1b1918` | Text | 17.5:1 on paper |
| `ink-soft` | `#5c5653` | Secondary text | 7.2:1 on paper, 6.5:1 on tint |
| `ink-invert` | `#f7f5f4` | Text on haku | 17.2:1 |
| `ink-invert-soft` | `#b9b2ae` | Secondary text on haku | 8.9:1 |
| `red` / `red-dark` | `#c4161c` / `#9c0f14` | Primary buttons, current item, errors, links in prose | 6.0:1 with white |
| `red-invert` | `#ff7a70` | Current item on haku | 7.4:1 |
| `line` / `line-strong` | `#dcd9d7` / `#857e7a` | Rules / input borders | input border 4.0:1 |

Use red for action, state and the patasi edge only.

## Typography

| Role | Font | Notes |
|---|---|---|
| Headings, UI | Anek Latin, variable | `.type-display` sets width 86% for display headings. The only preloaded font |
| Reading text | Newsreader | Article bodies, introductions |
| Nepali, Nepal Bhasa | Noto Sans Devanagari | Downloads only when a page contains Devanagari |

| Token | Size | Use |
|---|---|---|
| `text-display` | 42 to 96 px, fluid | Page h1 |
| `text-title` | 36 to 64 px | Section headings, article and film h1 |
| `text-heading` | 28 to 42 px | Sub-sections, lead cards |
| `text-lede` | 19 to 23 px | Introductions |
| Body | 17 px / 1.6 | UI and general text |
| `.prose` | 19 px / 1.7 | Long reading, 680 px measure |

Devanagari vowel signs need more height. Pass titles through `textLang()` and set `lang`; the CSS then uses a 1.32 line height, and screen readers switch language.

## Layout and spacing

- Tailwind's 4 px scale. Sections use `py-20 sm:py-28`; grids use `gap-x-8` or `gap-x-12`.
- `Container`: 1408 px wide, or 896 px with `size="reading"`. Side padding is 20, 32 and 48 px.
- Text introductions sit in 4 columns beside 8 columns of content.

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
| `ButtonLink` | `primary`, `outline`, `outlineInvert`. One primary per group |
| `CmsImage`, `Caption` | Every Sanity image. Natural proportions by default; `ratio` crops around the editor's hotspot. Blur placeholder built in |
| `PageHeader` | Black opening band |
| `SectionHeading`, `CallToAction`, `EmptyState` | Section furniture. Empty states speak to visitors, never to editors |
| `FilterLinks`, `SearchForm`, `Pagination` | List pages. All state is in the URL and works without JavaScript |
| `ProjectCard`, `ArticleCard`, `CollaborationCard` | No box or border. One link per card, stretched over it with `.card-link` |
| `VideoEmbed` | Still image with a Play button; YouTube loads on click |

Put `on-dark` on any black section so focus rings turn white.

## Motion

Colour changes on hover (150 ms) and a rotating dropdown arrow. Nothing animates on scroll or load. `prefers-reduced-motion` turns transitions and smooth scrolling off.
