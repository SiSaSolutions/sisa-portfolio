# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## Find the relevant code
Start with the known path, or run `node scripts/context.mjs <fragment>`: matching paths, risk tier, imports (`->`), importers (`<-`) and tests that reach them. It misses runtime links (routes by URL, CSS classes, `data/` keys read by string). Search those before editing shared behavior. Expand only as needed.

- Homepage order → `app/page.tsx`. Sections → `components/sections/`. Copy → `data/`. Shared UI → `components/ui/` and `app/globals.css`.
- Work → `SelectedWork.tsx`, `components/work/` (`Shot`, `WorkFigure`), `data/projects.ts`, `data/testimonials.ts`, `app/work/[slug]/page.tsx`. Client screenshots come from `scripts/capture-work.mjs`; review captures from `scripts/review-work.mjs`.
- Contact → `Contact.tsx` posts to `app/api/contact/route.ts`. Check shared validation and affected delivery paths.
- Public copy, links and images → check `docs/decisions.md` first. Security controls → `SECURITY.md`.

## Work at the tier of the riskiest file touched
`node scripts/context.mjs --changed` prints each changed file's tier, its importers and the tests to run.

- **Low** (`data/`, `public/`, docs): edit, `npm test`, `npm run lint`, check the rendered page if visible.
- **Medium** (components, routes, `lib/`, scripts): also check desktop and mobile; run `sisa-engineering:review-diff` before committing.
- **High** (`app/api/`, contact `lib/` modules, `next.config.ts`, env, dependencies): unclear request → `/pstack:reframe`; clear request → `/pstack:sharpen`. Then `sisa-engineering:implement-feature`, `review-diff` and `security-audit`.

Every tier: review the diff and report skipped checks.

## Keep context current
- `npm test` runs `npm run check:context` first. It fails on any path or npm script named here, in `CLAUDE.md` or in `docs/decisions.md` that no longer exists. Fix only the flagged line.
- Update pointers when routes, conventions or lookup boundaries change. Structure comes from source, so there is no index to regenerate.
- Task notes, plans and audit reports go in `/.context/` (gitignored) or the PR, never in tracked docs. Record a decision in `docs/decisions.md` only once it is approved and lasting.
- `node scripts/agent-metrics.mjs` shows tokens, exploration and re-reads per session; `--rework` shows fix-after-change rate.
