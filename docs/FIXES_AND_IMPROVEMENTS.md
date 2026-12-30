# Fixes and improvements

This records the first redesign, which is live. The later classical redesign (`redesign/classical-editorial`) replaces its look, not its behaviour; see `DESIGN_SYSTEM.md` and `FINAL_QA_REPORT.md`.

Branch `redesign/editorial-overhaul`, from `750b49a`. IDs refer to `PROJECT_AUDIT_REPORT.md`. "Browser" means a scripted Chrome check against the local production build; "code" means the change was reviewed but not exercised.

## Security

| ID | Problem | Solution | Files | Verified |
|---|---|---|---|---|
| S1 | Contact submissions publicly readable | Saved as `contactInquiry.<uuid>`; Sanity never serves dotted IDs without a token | `api/contact/route.ts` | Code. No write token was available locally |
| S2 | Vulnerable dependencies | In-range updates, `zod` 4.6.7 | `package.json` | `npm audit`: still 36, see Pending |
| S3 | No abuse limits | 5 requests per 10 minutes per IP, 32 KB body cap | `api/contact/route.ts`, `lib/rateLimit.ts` | Browser: 429 and 413 returned |
| S4 | `</script>` could escape JSON-LD | `<` is escaped | `JsonLd.tsx` | Output parses; the attack string itself was not tested |
| S5 | Missing security headers | Added; `X-Powered-By` removed | `next.config.ts` | Browser |
| S6 | Secret compared with `!==` | Constant-time comparison | `api/revalidate/route.ts` | Browser: 401 without a secret. Success path not tested |

## Functional

| ID | Solution | Files | Verified |
|---|---|---|---|
| F1, F2, F13 | One `SearchForm` that navigates from input events and is a real GET form | `SearchForm.tsx`, list pages | Browser: Back works, slow typing keeps every letter, form present without JavaScript |
| F3 | Films matched by video ID; the old archive address redirects (308) | `queries.ts`, `work/[slug]` | Browser |
| F4 | Body and contents list share one heading-ID function | `lib/headings.ts` | Browser: 8 of 8 links resolve |
| F5 | 404 and error pages inside the site layout | `(website)/not-found.tsx`, `error.tsx`, `[...rest]` | Browser for 404; error page by code |
| F6 | Footer lists CMS categories that have articles | `Footer.tsx` | Browser |
| F7 | Out-of-range pages redirect to the last page; unknown categories are ignored | List pages | Browser |
| F8 | Escape, navigation, resize and leaving with Tab close the menu | `MobileNavigation.tsx` | Browser for Escape and navigation |
| F9 | Dropdown opens on hover for a mouse only, on tap or Enter otherwise | `Navigation.tsx` | Browser, in a temporary page, because no CMS page uses a dropdown yet |
| F10 | Featured article sorted first in a single query | `queries.ts` | Browser with one article |
| F11 | TikTok shown | `SocialLinks.tsx` | Browser |
| F12 | Parsing and delivery errors separated | `api/contact/route.ts` | Browser: 400 and 503 |

Also fixed: reading time differed between card (8 min) and article (7 min); film descriptions repeated their own summary; the contact form now works without JavaScript.

## Design

U1 to U6 and R1 to R3 are covered by the new design system (`DESIGN_SYSTEM.md`) on every page. Hero and article covers keep their own proportions, team members share one grid in role order, film cards show 16:9 stills with running time and real dates, and film pages end with more films. No placeholder content or invented facts were added; visitor-facing text replaces CMS instructions.

## Performance, SEO, accessibility

- **P1 to P4:** 277 KB of fonts on the home page instead of 326 KB; detail pages are static with 60-second revalidation; YouTube loads on click; blur placeholders and AVIF are used.
- **E1 to E5:** metadata in `<head>`, real upload dates and durations, self-canonical pagination, `noindex` for searches, filters and empty categories, honest sitemap dates.
- **A1 to A5:** errors tied to fields with focus on the first, correct roles and heading order, `lang` on Devanagari titles, reduced motion.

## Code

C1 to C3 and D1: shared components replace repeated markup; unused modules removed; `npm run lint` uses the ESLint CLI; `.env.example` and README list the variables the code reads. `SANITY_API_READ_TOKEN` was dropped from both because nothing uses it.

## Checklist

- [x] Audit, redesign, functional fixes, SEO, accessibility, performance
- [x] Lint, typecheck, build, browser regression, Lighthouse
- [ ] **Owner:** delete or move the existing contact inquiry in Sanity (S1)
- [x] Reviewed and deployed
- [x] One contact message sent on the live site: accepted, not publicly readable
- [ ] **Owner:** confirm that message arrived in the inbox and Studio
- [ ] **Owner:** set `SANITY_REVALIDATE_SECRET` in Vercel; until then edits appear within about a minute instead of at once
- [ ] **Owner:** add `"page"` to the Sanity webhook filter
- [ ] Upgrade Sanity 3 to 7 and Next 15 to 16 to clear the remaining advisories

Content suggestions, for the team to decide: the introduction picture is a poster with text, and a photograph would suit it better; the hero uses a film frame until a wide photograph is added in Studio; all four team biographies and one collaboration description only say "Jojolapa"; the two collaborations have no slug, so their addresses are long IDs.
