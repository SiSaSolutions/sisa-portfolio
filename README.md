# SiSa Portfolio

The marketing and portfolio website for **SiSa** — a technology and digital
solutions brand focused on custom websites, web applications, and business
technology, with secondary hands-on technology services.

Built as an editorial, performance- and security-minded site. The visual
identity ("Midnight & Copper") pairs cinematic ink-navy sections with warm
paper editorial sections, a copper accent for CTAs and key metadata, and a
sea-glass teal reserved for interaction states. Earlier directions considered
are documented in [`design-directions.md`](./design-directions.md).

---

## Tech stack

- **Next.js (App Router)** with **React** and **TypeScript**
- **Tailwind CSS v4** (CSS-first tokens)
- **Framer Motion** for subtle, intentional motion only
- **Zod** for shared client/server form validation
- **lucide-react** for icons
- **next/font** for self-hosted fonts (Fraunces display serif, Inter sans)
- Deployed on **Vercel**

## Requirements

- Node.js `>= 20.9` (Next.js 16 minimum)
- npm

## Local development

```bash
npm install
npm run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the local dev server           |
| `npm run build` | Production build                     |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint                           |

## Environment variables

Copy `.env.example` to `.env.local` and fill in values as needed. Never commit
`.env.local` or any real secrets. Only `NEXT_PUBLIC_*` variables are exposed to
the browser — never place secrets in those.

| Variable               | Scope  | Required now | Purpose                                     |
| ---------------------- | ------ | ------------ | ------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public | No           | Canonical URL for metadata / OG / sitemap   |
| `RESEND_API_KEY`       | Secret | For email    | Delivers contact inquiries via Resend       |
| `CONTACT_TO_EMAIL`     | Secret | For email    | Inbox that inquiries are delivered to       |
| `CONTACT_FROM_EMAIL`   | Secret | For email    | Verified sender identity                    |
| `SLACK_WEBHOOK_URL`    | Secret | Optional     | Posts each lead to Slack (+ failure alerts) |

The contact form needs at least one delivery channel configured (Resend **or**
Slack) to accept submissions; with neither set it reports "not enabled yet."
Turnstile and Upstash variables in `.env.example` are **deferred** hardening.
See [SECURITY.md](./SECURITY.md).

## Project structure

```
app/                 Routes, layout, global styles, metadata, sitemap/robots
  privacy/           Privacy policy page
  work/[slug]/       Case-study route (reads from data/projects.ts)
components/
  ui/                Reusable primitives (Button, Card, Reveal, ...)
  sections/          Page sections (Hero, SelectedWork, Contact, ...)
data/                Content: projects, services, engineering, process, site
lib/                 Utilities: cn(), shared Zod validation
public/images/       Local project visuals (placeholders until real assets)
types/               Shared TypeScript types
```

Content lives in `data/` and is intentionally decoupled from presentation.

## Adding or updating work

1. Add a new entry to [`data/projects.ts`](./data/projects.ts). Cards and the
   case-study route read from this file, so no layout changes are needed.
2. Drop a real screenshot into `public/images/` (a 16:10 PNG works well) and
   point the project's `image.src` at it.
3. Update `image.width`, `image.height`, and `image.alt` to match the asset.

### Project visuals

Both projects use real homepage screenshots:

| Project           | Screenshot file                       | `data/projects.ts` field       |
| ----------------- | ------------------------------------- | ------------------------------ |
| Fork & Flower     | `public/images/forkandflower.png`     | `projects[0].image.src`        |
| Clark Spine       | `public/images/clark-spine.png`       | `projects[1].image.src`        |

To swap in an updated screenshot:

1. Capture the site at a **16:10** ratio (e.g. 1600×1000). PNG or WebP both work.
2. Drop the file into `public/images/`.
3. Point that project's `image.src` at the new file in
   [`data/projects.ts`](./data/projects.ts) and update `image.width`,
   `image.height`, and `image.alt`.

The layout is asset-agnostic — `ProjectVisual` renders whatever `image.src`
points to inside the refined browser frame, and `next/image` optimizes raster
files automatically (SVGs are served unoptimized). No layout code changes.

### Brand mark

The SiSa mark (two interlocking arcs) lives in
[`components/brand/Mark.tsx`](./components/brand/Mark.tsx) and inherits
`currentColor`, so it recolors per surface. The same paths back the favicon
(`app/icon.svg`) and the Open Graph image (`app/opengraph-image.tsx`). Replace
these three together if the mark is ever revised.

## Deployment (Vercel)

1. Push the repository to GitHub (`SiSaSolutions/sisa-portfolio`).
2. Import the project into Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` to the production URL in Vercel project settings.
4. Deploy. No custom build settings are required.

Automated deployments, custom domains, and CI are intentionally not configured
yet.

## Security

Security is treated as a product requirement. See [SECURITY.md](./SECURITY.md)
for the threat model, implemented controls, and deferred hardening. The contact
form POSTs to `/api/contact` and delivers via Resend and/or Slack once
configured (see Environment variables); it is guarded by same-origin, size, rate,
honeypot, and Zod validation checks. Turnstile bot protection is deferred.
