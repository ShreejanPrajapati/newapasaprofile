# Final QA report

30 December 2026, branch `redesign/editorial-overhaul`, local production build (`next build`, `next start`) with live Sanity content. Nothing has been deployed.

## Results

| Check | Result |
|---|---|
| ESLint, TypeScript, production build | Pass |
| 13 routes at 320, 375, 390, 430, 768, 1024, 1280, 1440, 1680 px (117 loads) | No horizontal overflow, broken images or failed requests |
| axe-core, WCAG 2.0 to 2.2 A/AA and best practices, at 375 and 1280 px | 0 violations (8 before) |
| Targets under 24 px at 375 px | 2, the contact radio buttons, which sit in 44 px labels (17 to 30 per page before) |
| 40 interaction checks: search, history, menus, forms, API, embeds, redirects, 404s, metadata, image proportions | Pass |
| Internal links | 49 crawled, none broken |
| Navigation dropdown: touch, keyboard, mouse | Pass, in a temporary test page |

Console errors in these runs come only from the Vercel Analytics and Speed Insights scripts, which exist only on Vercel.

## Lighthouse

Local build, simulated mobile throttling unless noted. Home is a median of 3 runs. For Work and the article, "before" is a single run and "after" is a median of 3 and 5.

| Page | | Perf | A11y | Best practices | SEO | LCP | CLS | Fonts | Total |
|---|---|---|---|---|---|---|---|---|---|
| Home | before | 98 | 100 | 96 | 100 | 2.33 s | 0 | 326 KB | 700 KB |
| | after | 100 | 100 | 96 | 100 | 1.66 s | 0 | 277 KB | 625 KB |
| Work | before | 92 | 99 | 96 | 92 | 3.38 s | 0.001 | 384 KB | 766 KB |
| | after | 100 | 100 | 96 | 100 | 1.36 s | 0 | 301 KB | 758 KB |
| Article | before | 100 | 100 | 96 | 92 | 1.58 s | 0.013 | 84 KB | 352 KB |
| | after | 100 | 100 | 96 | 100 | 1.81 s | 0.029 | 159 KB | 448 KB |
| Home, desktop | before | 100 | 100 | 96 | 100 | 0.51 s | 0.012 | 326 KB | 710 KB |
| | after | 100 | 100 | 96 | 100 | 0.47 s | 0.001 | 277 KB | 678 KB |

The article page is slightly heavier and slower than before, though well inside "good" (LCP 2.5 s, CLS 0.1); one of its runs reached 2.56 s. JavaScript is unchanged at about 190 KB. The missing 4 points in Best practices are the Vercel scripts above.

## Remaining issues

1. **Critical, owner action:** the existing contact inquiry in the public Sanity dataset can still be read by anyone. Delete it in Studio, or copy it elsewhere first. Until this branch is deployed, new messages are exposed the same way.
2. 36 `npm audit` advisories remain (1 critical, 15 high). They come from Sanity 3's command-line and Studio packages and from PostCSS inside Next 15. Clearing them needs major upgrades.
3. The rate limit is kept in memory per server instance, so it slows abuse rather than stopping it. Vercel Firewall can enforce a shared limit.
4. 404 pages are drawn by JavaScript, as they already were on the live site: Next.js sends the right status with an empty body for `notFound()`.
5. `/work` cannot use the browser's back/forward cache, because it is rendered per request for search.

## Not tested

- Contact delivery to Sanity, Resend or the webhook, and a successful revalidation call: these need production secrets.
- Studio editing: `/studio` loads, then asks for this local address to be allowed in Sanity.
- Safari, Firefox and physical devices: all browser checks ran in Chrome.
- Screen readers: only automated accessibility checks and keyboard paths were run.

## Deployment readiness

Ready for review and a preview deployment. No new environment variables are needed. After deploying, send one contact message and publish one CMS edit to cover the untested paths.
