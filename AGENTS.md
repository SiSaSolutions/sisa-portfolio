<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Find the relevant code
Start with the known path or run `node scripts/context.mjs contact` with a feature or path fragment. It lists current matching paths and direct local imports, including untracked source. It misses runtime links and reverse callers. Check relevant symbols and URLs with targeted searches before editing shared behavior. Expand only as needed.

- Homepage order → `app/page.tsx`. Sections → `components/sections/`. Copy → `data/`. Shared UI → `components/ui/` and `app/globals.css`.
- Work → `SelectedWork.tsx`, `components/work/` (`Shot`, `WorkFigure`), `data/projects.ts`, `data/testimonials.ts`, `app/work/[slug]/page.tsx`. Client screenshots come from `scripts/capture-work.mjs`; review captures from `scripts/review-work.mjs`.
- Contact → `Contact.tsx` posts to `app/api/contact/route.ts`. Check shared validation and affected delivery paths.

Treat source as authoritative. Update these pointers when routes, conventions or lookup boundaries change. Keep task history out of startup context. No separate index to regenerate.

Review the diff, run `npm test` and `npm run lint`, and verify affected behavior directly. Check desktop and mobile for UI changes. Report skipped checks.
