# SiSa Portfolio

The marketing and portfolio website for **SiSa** — a technology and digital
solutions brand focused on custom websites, web applications, and business
technology, with secondary hands-on technology services.

Built as a dark-first, editorial, performance- and security-minded site.

---

## Tech stack

- **Next.js (App Router)** with **React** and **TypeScript**
- **Tailwind CSS v4** (CSS-first tokens)
- **Framer Motion** for subtle, intentional motion only
- **Zod** for shared client/server form validation
- **lucide-react** for icons
- **next/font** for self-hosted fonts (Fraunces, Inter, Geist Mono)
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

| Variable               | Scope  | Required now | Purpose                                   |
| ---------------------- | ------ | ------------ | ----------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public | No           | Canonical URL for metadata / OG / sitemap |

The remaining variables in `.env.example` (email provider, Turnstile, rate
limiting) are **deferred** and only needed when the production contact form is
enabled. See [SECURITY.md](./SECURITY.md).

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

### Replacing placeholder visuals

The two projects ship with clearly-marked SVG placeholders
(`public/images/*.svg`). Replace them with real screenshots to go live — the
layout is asset-agnostic, so only the `image` fields in `data/projects.ts`
change.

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
form is intentionally inert until server-side validation, bot protection, rate
limiting, and secure email delivery are wired.
