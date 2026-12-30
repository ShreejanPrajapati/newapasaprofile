# Final QA report

## Photo-led redesign

30 December 2026, branch `redesign/photo-led`, local production build with live Sanity content. Not deployed at the time of writing.

| Check | Result |
|---|---|
| ESLint, TypeScript, production build | Pass |
| 13 routes at nine widths, 320 to 1680 px (117 loads) | No horizontal overflow, broken images or failed requests |
| axe-core at 375 and 1280 px | 0 violations |
| Browser flows (navigation, search, filters, pagination, video, contact form, links) | 40 of 40 pass |
| Interest tiles | All six counts match the page they open |
| White text over pictures, brightest pixel behind it, six widths | Lowest 5.6:1 |
| Scroll reveals | Nothing left hidden at the end of any main page |
| Lighthouse, mobile home, work and article, desktop home | Performance 100, accessibility 100, best practices 96, SEO 100 |

Best practices is 96 only because the Vercel analytics scripts do not exist on a local server.

Found and fixed during testing: text ran past the picture shade at 1024 px (3.6:1); the introduction was half faded at the bottom of the first desktop screen; the Play button's focus ring was hidden; Poppins changed Devanagari numerals into Latin ones.

One React hydration error (#418) was logged once on `/articles/category/newari-food` in an earlier run. It did not return in 144 targeted loads or in a second full crawl, and its cause is not known.

## Classical redesign

30 December 2026, branch `redesign/classical-editorial`, local production build with live Sanity content. Deployed the same day (commit `cee3a79`).

| Check | Result |
|---|---|
| ESLint, TypeScript, production build | Pass |
| 13 routes at nine widths, 320 to 1680 px (117 loads) | No horizontal overflow, broken images or failed requests |
| axe-core at 375 and 1280 px | 0 violations |
| 40 interaction checks | Pass |
| Scroll reveals on Home, and at the end of six pages | All content fully visible once scrolled to |

Lighthouse, one run per page. "Live" is the median recorded for the previous redesign below.

| Page | Perf | A11y | Best practices | SEO | LCP (live) | CLS | Fonts (live) |
|---|---|---|---|---|---|---|---|
| Home | 100 | 100 | 96 | 100 | 0.91 s (1.66) | 0 | 110 KB (277) |
| Work | 100 | 100 | 96 | 100 | 1.36 s (1.36) | 0 | 119 KB (301) |
| Article | 100 | 100 | 96 | 100 | 1.81 s (1.81) | 0 | 62 KB (159) |
| Home, desktop | 100 | 100 | 96 | 100 | 0.49 s (0.47) | 0.004 | 110 KB (277) |

Not tested: Safari, Firefox, physical devices, screen readers, and contact delivery from this branch (its code is unchanged apart from styling).

## Previous redesign

Deployed to production on 30 December 2026. After deployment, one labelled contact message was sent: the API accepted it and it was not publicly readable. Its arrival in the inbox and Studio has not been confirmed. The rest of this report describes the state before that deployment.

30 December 2026, branch `redesign/editorial-overhaul`, local production build (`next build`, `next start`) with live Sanity content.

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
