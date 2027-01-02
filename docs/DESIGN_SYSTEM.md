# Design system

Tokens live in `src/styles/globals.css`. Tailwind's default palette and radii are switched off, so only the colours and radii below exist as utilities.

## Idea

The pictures lead. Every main page opens on a wide frame from one of Newa Pasa's own films, and the homepage offers films and articles by interest through picture tiles. Around them the interface is plain: white pages, dark brown, the red of the logo, and rounded cards. The direction follows two sites the team chose as references, explorethimi.com and bhaktapur.com; the colours, pictures and words are Newa Pasa's own.

Gradients are used only to keep text readable on pictures (`.photo-shade`, `.tile-shade`). There are no shadows, patterns or decorative icons.

## Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `paper` | `#ffffff` | Page background | |
| `parchment` | `#f8f4f0` | Alternate sections, plain page headers | |
| `field` | `#ffffff` | Cards, form inputs, logo plates | |
| `timber` | `#20110d` | Photo shades, film pages, footer | |
| `ink` | `#1f1512` | Text | 17.9:1 on paper |
| `ink-soft` | `#5f524c` | Secondary text | 7.5:1 on paper, 6.9:1 on parchment |
| `ink-invert` | `#fffaf6` | Text on timber and pictures | 17.7:1 on timber |
| `ink-invert-soft` | `#cdbfb7` | Secondary text on timber | 10.2:1 |
| `brick` / `brick-dark` | `#b71f1c` / `#8e1613` | Buttons, current item, errors, links in prose | 6.5:1 on paper |
| `brick-tint` | `#fbeae7` | Current page in the navigation | 5.6:1 with brick text |
| `line` / `line-strong` | `#e8dfd8` / `#87796f` | Rules, card borders / input borders | input border 4.2:1 |
| `timber-line` | `#46332c` | Rules on timber | |

White text over the page pictures measured at least 5.6:1 at six widths from 320 to 1680 px. Measure again after changing a picture or a shade.

## Typography

| Role | Font | Notes |
|---|---|---|
| Headings | Poppins 600 | English and other Latin text |
| Nepali and Nepal Bhasa headings | Mukta 600 | Poppins draws Devanagari numerals as Latin ones |
| Body, navigation, forms | Mukta 400, 500, 600 | Covers Latin and Devanagari |

| Token | Size | Use |
|---|---|---|
| `text-display` | 34 to 60 px, fluid | Page h1 |
| `text-title` | 26 to 38 px | Section headings, article and film h1 |
| `text-heading` | 22 to 27 px | Sub-sections, large tiles |
| `text-subhead` | 19 px | Card titles |
| `text-lede` | 19 to 21 px | Introductions |
| Body | 17 px / 1.65 | General text |
| `.prose` | 18 px / 1.75 | Long reading |
| `text-meta` | 15 px | Dates, categories, captions |

Pass titles through `textLang()` and set `lang`: Devanagari then gets Mukta and a 1.4 line height, and screen readers switch language.

## Layout and spacing

- Sections use `py-section`, 64 to 104 px, and alternate white and parchment. Smaller gaps use Tailwind's 4 px scale.
- `Container`: `page` 1312 px, `film` 1088 px, `reading` 832 px. Text measure is 680 px (`max-w-measure`).
- Text aligns left. Only the closing call to action is centred.
- `rounded-card` (14 px) for cards, tiles and pictures; `rounded-control` (8 px) for buttons and inputs; filters are pills.

## Breakpoints

| Name | From | What changes |
|---|---|---|
| base | 320 px | One column, full-screen menu, filters scroll sideways |
| `sm` | 640 px | Two-column grids |
| `md` | 768 px | Portrait article cover beside its title |
| `lg` | 1024 px | Desktop navigation, three-column grids, interest mosaic, sticky contents list |
| `xl` | 1280 px | YouTube button in the header; page pictures shaded on the text side only |

## Pictures

- `src/data/stills.ts` lists the film frames used as page pictures, each with a description. YouTube keeps three frames per film. `zoom` crops letterbox bars or a corner logo. Choose frames without lettering, subtitles or sponsors.
- The homepage picture can be replaced in Studio: Homepage, **Hero Background Photograph**. The older hero image is now **Introduction Picture** and appears beside the introduction.

## Components

| Component | Use |
|---|---|
| `StillImage` | A film frame filling its parent |
| `PageHeader` | Page opening; with `still` a picture banner, without it a plain band |
| `Interests` | Picture tiles by festival, dance or food. Counts are calculated, and a tile with nothing behind it is not shown |
| `ButtonLink` | One primary button per group, `outline` or `outlineInvert` for the second |
| `CmsImage`, `Caption` | Every Sanity image. Natural proportions by default; `ratio` crops around the editor's hotspot |
| `SectionHeading`, `CallToAction`, `EmptyState` | Section furniture. Empty states speak to visitors, never to editors |
| `FilterLinks`, `SearchForm`, `Pagination` | List pages. All state is in the URL and works without JavaScript |
| `ProjectCard`, `ArticleCard`, `CollaborationCard` | Bordered, rounded. One link per card, stretched over it with `.card-link` |
| `VideoEmbed` | Still image with a Play button; YouTube loads on click |

Put `on-dark` on any dark or picture section so focus rings turn light.

## Motion

CSS only, no library. The one script is the pause button in `Lamplight`.

| Motion | Where |
|---|---|
| 250 ms colour change | Links, buttons, navigation, card borders |
| Picture scales to 1.04 | Cards and tiles, on hover |
| Part-fade, 400 ms | New page (`template.tsx`) |
| Fade and 16 px rise, tied to scroll | `.reveal`, on sections below the first screen |
| Flame light and sparks, continuous with a pause button | Homepage hero (`Lamplight`), only with the built-in flame still |
| Words rise, picture eases back, once | Homepage hero |
| Picture leaves slower than the page | `.banner-photo`: hero and `PageHeader` with a still |
| Cards arrive one after another | `.stagger` around `.reveal` cards |
| Picture comes to rest at its size | `.card-image` inside `.reveal` |
| Picture opens from the middle | `.unveil`: introduction and article pictures |
| Reading progress line | Article pages (`.read-track`, `.read-progress`) |
| Menu items follow one another | Phone menu (`.menu-cascade`) |
| Header rule appears, logo settles | First 80 px of scroll |

Scroll-driven effects sit behind `@supports`; other browsers show the finished page. `prefers-reduced-motion` turns all of it off. Never put `.reveal` on content visible at load, even partly.
