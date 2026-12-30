# Newa Pasa — Cultural Media Website & CMS

**Documenting Culture. Connecting Generations.**

An independent cultural media, documentary archive, and editorial publication dedicated to preserving and promoting Newa heritage through research, documentaries, photography, and visual storytelling.

- **Public Domain:** `https://newapasa.vercel.app`
- **CMS Studio Route:** `/studio`

---

## Architecture & Stack

- **Frontend:** Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide React
- **Typography:** Anek Latin (headings, UI), Newsreader (reading text), Noto Sans Devanagari (Nepali and Nepal Bhasa). See `docs/DESIGN_SYSTEM.md`
- **CMS:** Sanity v3 (`next-sanity`, Sanity Studio, Portable Text, Sanity Image Pipeline)
- **Validation:** Zod (client & server validation on `/api/contact`)
- **Hosting:** Vercel + Sanity Cloud

---

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required variables:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset name (default: `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version (e.g. `2025-03-01`) |
| `SANITY_REVALIDATE_SECRET` | Shared secret for `/api/revalidate` webhook |
| `NEXT_PUBLIC_SITE_URL` | `https://newapasa.vercel.app` (or `http://localhost:3000` locally) |
| `CONTACT_EMAIL` | Destination email for contact/collaboration inquiries |
| `SANITY_API_WRITE_TOKEN` | Server-only token that saves contact inquiries to Sanity |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Sends contact inquiries by email through Resend |
| `CONTACT_WEBHOOK_URL`, `CONTACT_FORM_SECRET` | Forwards inquiries to a webhook, with an optional secret header |

The contact form needs at least one delivery channel: Sanity, Resend or a webhook. Without one it tells visitors to email instead.

### 3. Run Development Server

```bash
npm run dev
```

- Public website: `http://localhost:3000`
- Sanity Studio: `http://localhost:3000/studio`

### 4. Checks

```bash
npm run lint
npm run typecheck
npm run build
```

---

## Sanity CMS Configuration

### 1. Create Project & CORS Origins

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage).
2. Under **API → CORS Origins**, add:
   - `http://localhost:3000` (Allow credentials: Yes)
   - `https://newapasa.vercel.app` (Allow credentials: Yes)

### 2. Roles, Permissions & Publishing Workflow

Newa Pasa uses Sanity's native Draft/Publish lifecycle paired with an explicit `status` field (`draft`, `in_review`, `published`, `archived`):

- **Public Queries:** All public GROQ queries strictly require `status == "published" && !(_id in path("drafts.**"))`. Drafts and `in_review` documents are never exposed publicly or indexed in `/sitemap.xml`.
- **Roles (configure in Sanity Manage → Members / Access Control):**
  - **Admin:** Full content access, publish/archive, manage settings and team members.
  - **Editor:** Review, edit, and publish authorized content.
  - **Contributor:** Create and edit drafts (`draft` / `in_review`). Note: Granular custom role restrictions (e.g., preventing Contributors from publishing) require a Sanity Growth/Enterprise plan; on the Free plan, enforce review discipline using the `In Review` folder in Studio alongside the built-in Administrator/Editor roles.

### 3. Instant Revalidation Webhook

In **Sanity Manage → API → Webhooks**, create a webhook:
- **URL:** `https://newapasa.vercel.app/api/revalidate`
- **Trigger on:** Create, Update, Delete
- **Filter:** `_type in ["article", "project", "homepage", "aboutPage", "siteSettings", "teamMember", "collaboration", "category", "tag", "page"]`
- **HTTP Headers:** `x-sanity-webhook-secret: <your SANITY_REVALIDATE_SECRET>`

---

## Deployment (Vercel + Custom Domain)

1. Push this repository to GitHub (`.env.local` is gitignored).
2. Import the repository in [Vercel](https://vercel.com).
3. Add all environment variables from `.env.example` in **Vercel Project Settings → Environment Variables**.
4. Deploy.
5. Your site will be live at `https://newapasa.vercel.app` (you can attach `newapasa.com.np` later under **Vercel Project Settings → Domains**).
6. Verify `/sitemap.xml`, `/robots.txt`, and `/studio` after deployment.
