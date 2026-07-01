# SiSa Portfolio — Implementation Plan

Incremental build plan. Checked items are complete.

## Phase 0 — Repository & Git

- [x] Scaffold Next.js (App Router) + TypeScript + Tailwind
- [x] Add dependencies: Framer Motion, Zod, lucide-react, clsx, tailwind-merge
- [x] `.gitignore` (excludes env/secrets, keeps `.env.example`)
- [x] Safe `.env.example` (names + comments only)
- [ ] Initial commit: `chore: initialize SiSa portfolio project`
- [ ] Create private `SiSaSolutions/sisa-portfolio` remote and push `main`

## Phase 1 — Foundation

- [x] Security headers + CSP in `next.config.ts` (`poweredByHeader: false`)
- [x] Design tokens (Tailwind v4 `@theme`, CSS variables) in `app/globals.css`
- [x] Fonts via `next/font` (Fraunces, Inter, Geist Mono)
- [x] UI primitives: Container, Button, Card, Badge, SectionHeading, Reveal
- [x] Content data model: projects, services, engineering, process, site
- [x] Shared Zod contact schema (`lib/validation.ts`)
- [x] Initial `README.md`, `SECURITY.md`, `tasks.md`

## Phase 2 — First visual milestone

- [ ] Root layout, metadata defaults, fonts wired
- [ ] Site shell + accessible Nav + MobileNav
- [ ] Hero section
- [ ] Selected Work section + project visual/mockup component
- [ ] Local placeholder assets
- [ ] Lint + typecheck clean; responsive review

## Phase 3 — Portfolio completion

- [ ] Capabilities (primary services)
- [ ] Technology Services secondary callout
- [ ] Engineering Expertise
- [ ] About (no employer name)
- [ ] Process (4 steps)
- [ ] Contact (fields, honeypot, states, privacy notice) — inert
- [ ] Guarded/disabled `app/api/contact` route stub
- [ ] Footer
- [ ] SEO metadata, OG image placeholder, sitemap/robots
- [ ] Privacy Policy page
- [ ] Case-study stub route `work/[slug]`

## Phase 4 — Final quality, security & production readiness

- [ ] Lint, typecheck, production build, `npm audit`
- [ ] Verify links, nav, keyboard support, focus states, alt text
- [ ] Verify no unrestricted remote image domains
- [ ] Responsive review at common breakpoints
- [ ] Verify headers/CSP; confirm form is inert & safe
- [ ] Verify no secrets tracked by Git
- [ ] Remove dead code; finalize docs
- [ ] Final implementation + security summary
