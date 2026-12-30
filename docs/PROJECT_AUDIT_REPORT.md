# Project audit report

Audited 30 December 2026 against commit `750b49a`. The build's chunk hashes match `https://newapasa.vercel.app`, so production runs this commit.

## Stack as found

| Area | Finding |
|---|---|
| Framework | Next.js 15.5 (App Router), React 19, TypeScript strict, Tailwind CSS 4 |
| CMS | Sanity 3 with an embedded Studio at `/studio`; ISR of 60 s plus a `/api/revalidate` webhook |
| Content | Sanity documents, merged with a static archive of 30 YouTube films in `src/data/youtubeProjects.ts` |
| Forms | `/api/contact`: Zod, honeypot, then Sanity write, Resend email and optional webhook |
| Auth | None on the public site; Studio uses Sanity's own login |
| Hosting | Vercel, no `vercel.json`, Analytics and Speed Insights enabled |
| Tests | None. Lint, typecheck and production build all passed at baseline |

## Method

- Every source file was read.
- 13 routes were loaded in Chrome at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1680 px (117 page loads), recording overflow, console output, failed requests, broken images, target sizes and heading order. axe-core ran at 375 and 1280 px.
- 31 scripted interaction checks covered search, history, menus, forms, API responses, embeds and every internal link.
- Lighthouse 13 was run against the local production build.

## Issues

| ID | Category | Severity | Location | Description | Recommended Fix | Status |
|---|---|---|---|---|---|---|
| S1 | Security | Critical | `api/contact`, Sanity `production` dataset | Contact submissions are stored as ordinary documents in a public dataset. The name, email and message of the one stored inquiry can be read by anyone through the Sanity API without a token | Store inquiries under a dotted ID, which Sanity never serves without a token. Delete or move the existing document | Open |
| S2 | Security | High | `package.json` | `npm audit`: 36 advisories (1 critical, 15 high). Most come from the Sanity 3 CLI and Studio; `zod` is a direct dependency | Update `zod` and in-range packages; plan a Sanity major upgrade separately | Open |
| S3 | Security | Medium | `api/contact` | No rate limit or body size limit | Limit both | Open |
| S4 | Security | Medium | `JsonLd.tsx` | JSON-LD is written with raw `JSON.stringify`; a CMS string containing `</script>` would break out of the tag | Escape `<` | Open |
| S5 | Security | Medium | `next.config.ts` | No `nosniff`, referrer, framing or permissions headers; `X-Powered-By` is exposed | Add headers | Open |
| S6 | Security | Low | `api/revalidate` | Secret compared with `!==` | Constant-time comparison | Open |
| F1 | Functional | High | `ArticleSearch`, `ProjectGrid` | After a search, Back is undone: the effect pushes the query again, so the visitor is trapped | Navigate from input events, not from a URL-watching effect | Open |
| F2 | Functional | High | `ProjectGrid` | Typing at normal speed loses characters: "kathmandu" became "ktmnu" | Same as F1 | Open |
| F3 | Functional | High | `queries.ts` | "The Boy Priest of Kwa Baha" is listed twice on `/work`. The CMS stores a `youtu.be` URL and the archive a `watch?v=` URL, and they are compared as strings. The film also has two pages in the sitemap | Compare video IDs; redirect the archive URL to the CMS page | Open |
| F4 | Functional | High | `ArticleTOC`, `ArticleBody` | 3 of 8 contents links on the live article go nowhere: the two components build IDs differently. Devanagari headings would get an empty ID | One shared, Unicode-aware ID function | Open |
| F5 | Functional | High | `not-found.tsx`, `error.tsx` | 404 and error pages have no header, footer or `main` landmark | Move them into the website layout | Open |
| F6 | Functional | High | Footer | All 6 category links lead to empty pages; the one category with an article is not listed | List CMS categories that have articles | Open |
| F7 | Functional | Medium | List pages | `?page=99` shows an empty list under "Showing 28–31 of 31"; an unknown `?category=` shows nothing | Redirect to the last page; ignore unknown categories | Open |
| F8 | Functional | Medium | `MobileNavigation` | Escape does not close the menu, and it stays open after tapping the logo | Close on Escape and on route change | Open |
| F9 | Functional | Medium | `Navigation` | On touch, a tap fires `mouseenter` (open) then `click` (close), so CMS dropdowns would close at once | Hover for mouse only | Open |
| F10 | Functional | Medium | `articles/page.tsx` | If the only article is featured, "No articles published yet" appears beneath it. A featured article from page 2 also appears twice | Sort featured first in one query | Open |
| F11 | Functional | Medium | `SocialLinks` | TikTok is set in the CMS but never shown | Render it | Open |
| F12 | Functional | Medium | `api/contact` | Delivery exceptions return "Malformed request payload" with status 400 | Separate parsing from delivery | Open |
| F13 | Functional | Low | Search forms | Search does nothing without JavaScript | Use a real GET form | Open |
| U1 | UI/UX | High | About, empty states, placeholder image | Visitors see CMS instructions, e.g. "Edit this story in Sanity Studio under Website Management" and "Open Studio" buttons | Write for visitors | Open |
| U2 | UI/UX | High | Home hero, article cover | Images are cropped to fixed ratios: the hero poster loses its title, the portrait article photo loses most of its height | Respect the asset's own ratio | Open |
| U3 | UI/UX | High | Whole site | Cream, serif and bordered cards with a small red label over every heading. It is generic and unrelated to the black, red and white logo | New design system based on the brand | Open |
| U4 | UI/UX | Medium | Team | Every member sits alone in a three-column row; four people take almost 4,000 px | One grid in role order | Open |
| U5 | UI/UX | Medium | Film cards | 4:3 `hqdefault` thumbnails are upscaled and soft; summaries only repeat the title | Use 16:9 `maxresdefault`; show duration and date | Open |
| U6 | UI/UX | Medium | Header | The logo is 36 px and unreadable, with no site name beside it | Larger logo with a wordmark | Open |
| R1 | Responsive | Medium | `/contact`, `/work/*` | Content is 8 px and 2 px wider than a 320 px screen | Let controls wrap | Open |
| R2 | Responsive | Medium | Header | Full navigation appears at 768 px with no room for CMS pages | Switch at 1024 px | Open |
| R3 | Responsive | Medium | Whole site | 17 to 30 targets per page are under 24 px high at 375 px | Pad links and controls | Open |
| P1 | Performance | Medium | `layout.tsx` | Four font families; 326 KB of fonts on the home page | Two families | Open |
| P2 | Performance | Medium | Detail pages | Articles, films and collaborations render on every request | Generate statically with ISR | Open |
| P3 | Performance | Medium | `VideoEmbed` | The YouTube player loads before anyone presses play | Load on click | Open |
| P4 | Performance | Low | Images | Blur placeholders are fetched but unused; AVIF is off | Use both | Open |
| E1 | SEO | High | Dynamic pages | Metadata is streamed into the body, so Lighthouse finds no meta description on `/work` or articles | Render metadata in the head | Open |
| E2 | SEO | Medium | `seo.ts` | `VideoObject.uploadDate` is `2026-01-01` for every archive film, which is not true | Use the real YouTube dates | Open |
| E3 | SEO | Medium | List pages | Pages 2 and up declare page 1 as canonical; search results are indexable | Self-canonical pages, `noindex` for searches | Open |
| E4 | SEO | Low | Category pages | Empty category pages are indexable | `noindex` while empty | Open |
| E5 | SEO | Low | `sitemap.ts` | Static pages claim to have changed at every crawl | Omit the date | Open |
| A1 | Accessibility | Medium | Contact form | Errors are not tied to fields, focus does not move, and inputs lack `autocomplete` | Per-field errors, focus the first | Open |
| A2 | Accessibility | Medium | Filters, inquiry type, dropdown | `tablist` and `menu` roles without the matching behaviour | Links, radio buttons and a disclosure | Open |
| A3 | Accessibility | Medium | `/work`, category pages | Headings jump from h1 to h3 | Correct levels | Open |
| A4 | Accessibility | Medium | Devanagari titles | No `lang`, so screen readers use English pronunciation | Mark the language | Open |
| A5 | Accessibility | Low | Animations, scrolling | Reduced-motion preference is ignored | Honour it | Open |
| C1 | Code Quality | Medium | Cards, headers, buttons | The same button, label and figure markup is repeated across 15+ files; partner labels are defined twice | Shared components | Open |
| C2 | Code Quality | Low | `live.ts`, `client.ts`, `env.ts`, `queries.ts`, `collaborations.ts` | Unused exports | Remove | Open |
| C3 | Code Quality | Low | `package.json` | `next lint` is deprecated and removed in Next 16 | Use the ESLint CLI | Open |
| D1 | Deployment | Medium | `.env.example`, README | `SANITY_API_WRITE_TOKEN` and `CONTACT_WEBHOOK_URL` are undocumented; the documented webhook filter omits `page` | Document them | Open |

## Checked, no issue found

No secrets in the repository or its history of tracked files, no broken images, no failed requests, no hydration errors, no missing `alt`, no dead internal links (52 crawled), external links use `noopener`, Portable Text links are protocol-checked, email HTML is escaped.
