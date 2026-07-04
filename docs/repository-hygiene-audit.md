# Repository Hygiene Audit

_Read-only audit. No files were deleted, moved, staged, committed, or modified. This report is the only file created._

Branch: `portfolio-v2` · Generated from `git status`, `git ls-files`, `git check-ignore`, `package.json`, `.gitignore`, and import-reference grep.

## Summary

| Metric | Count |
|---|---|
| Tracked files | 62 |
| Untracked files (excl. git-ignored) | 64 |
| Recommended **Keep** (track in git) | 15 |
| Recommended **Ignore** (keep local, gitignore) | 49 |
| Recommended **Delete** | 0 (see note) |
| Needs **Review** / decision | 3 (screenshot commit policy, `design-directions.md`, local tooling delete-vs-ignore) |

Key finding: **no untracked source file is stray** — every `.ts`/`.tsx` under `lib/`, `components/motion/`, and the test dirs is imported and required to build/test. The real clutter is (a) 25 generated screenshot PNGs and (b) local agent tooling (`.agents/`, `.claude/`, `skills-lock.json`) that `.gitignore` does not cover, so they keep surfacing as untracked. `.next/` is already correctly ignored.

Also pending (tracked deletions, intentional — not clutter): `components/sections/Engineering.tsx`, `data/engineering.ts`, `public/images/clark-spine.svg`, `public/images/fork-and-flower.svg` (the SVG placeholders were replaced by `*.png`). These finalize on commit.

## Untracked File Inventory

| File / group | Category | Why it exists / purpose | Referenced? | Recommendation | Risk if removed |
|---|---|---|---|---|---|
| `lib/origin.ts` | Required source | Origin/CSRF allowlist for contact route | `app/api/contact/route.ts:4`, route test | **Keep** | High — route won't build |
| `lib/client-ip.ts` | Required source | Trusted client-IP for rate limit | `route.ts:5` | **Keep** | High |
| `lib/rate-limit.ts` | Required source | Upstash/in-memory limiter | `route.ts:6`, route test | **Keep** | High |
| `lib/turnstile.ts` | Required source | Server Turnstile verify | `route.ts:7`, route test | **Keep** | High |
| `lib/motion.ts` | Required source | Shared framer-motion tokens (`easeOutSoft`, `viewportOnce`…) | `Reveal.tsx`, `HoverLift`, `DrawLine` | **Keep** | High — several sections break |
| `components/motion/CursorGlow.tsx` | Required source | Hero cursor glow | `Hero.tsx:5,47` | **Keep** | High |
| `components/motion/HoverLift.tsx` | Required source | Pricing card lift | `Packages.tsx:6,23` | **Keep** | High |
| `components/motion/DrawLine.tsx` | Required source | Process connector line | `Process.tsx:4,25` | **Keep** | High |
| `lib/__tests__/validation.test.ts` | Required source (test) | Zod schema tests | `npm test` (vitest) | **Keep** | Med — loses coverage |
| `app/api/contact/__tests__/route.test.ts` | Required source (test) | Route security tests | `npm test` | **Keep** | Med |
| `vitest.config.ts` | Required config | Vitest + `@/` alias | `npm test` | **Keep** | High — tests won't run |
| `public/images/forkandflower.png` | Required asset | Project card visual | `data/projects.ts:32` | **Keep** | Med — broken image |
| `public/images/clark-spine.png` | Required asset | Project card visual | `data/projects.ts:59` | **Keep** | Med — broken image |
| `.screenshots/shoot.mjs` | Useful dev tooling | Screenshot generator + prune | `package.json` scripts `screenshots`, `screenshots:prune` | **Keep** (track) | Low |
| `.screenshots/README.md` | Required documentation | Screenshot retention policy | referenced by workflow | **Keep** (track) | Low |
| `.screenshots/*.png` (25 files) | Generated artifact | `shoot.mjs` output: `home-*`, `hero/about/services/pricing/work/process/contact-*` × breakpoint, `home-reduced-motion` | Output only; not imported | **Ignore** | None — regenerable via `npm run screenshots` |
| `.agents/**` (22 files) | Local tooling clutter | caveman plugin skill install | Not referenced by app | **Ignore** (delete optional) | None |
| `.claude/launch.json` (1) | Local tooling clutter | Local Claude Code launch config | Not referenced by app | **Ignore** | None |
| `skills-lock.json` | Local tooling clutter | caveman skills lockfile | Not referenced by app | **Ignore** (delete optional) | None |

Nothing classified **Delete** outright: the local-tooling files are safe to simply gitignore (or delete if you don't use the caveman plugin here). No timestamped, random-ID, temp, or debug files exist.

## Screenshot Workflow Findings

**Scripts.** One script only: `.screenshots/shoot.mjs` (the earlier `shoot-hero.mjs` / `shoot-redesign.mjs` / `shoot-techband.mjs` and the "redesign-*/ pricing-update-* / techband-*" duplicate captures were already consolidated and pruned). It is actively referenced by `package.json` (`screenshots`, `screenshots:prune`). No CI, test, or doc references beyond that.

**Output behavior (already correct).** Deterministic `{target}-{breakpoint}.png` names — no timestamps, hashes, or suffixes. Fixed paths overwrite in place; a post-capture prune deletes any PNG outside the canonical set, so reruns cannot accumulate duplicates (verified: 25 → 25 on rerun). Captures run against a production build with the fixed nav hidden for section shots, so images are clean.

**Duplicate / stale files.** None currently. The 25 files are exactly the canonical set (`home` ×{desktop,tablet,mobile}, `home-reduced-motion`, and 7 sections × 3 breakpoints).

**The one gap:** these PNGs are untracked **and not git-ignored**, so they perpetually reappear as untracked noise and could be committed by accident.

**Recommended final structure:**
```
.screenshots/
  shoot.mjs          # tracked (tooling)
  README.md          # tracked (policy)
  *.png              # git-ignored (generated locally on demand)
```

**Required `.gitignore` entries:**
```gitignore
# Generated screenshots — keep the script + README, ignore the images
/.screenshots/*.png
```

**Recommended policy:** keep screenshots **local + git-ignored**, regenerated with `npm run screenshots` when needed (they are not wired into any assertion, so committing them adds binary churn without test value). If you later want approved visual baselines, promote a curated subset into a tracked `.screenshots/baseline/` and negate it (`!/.screenshots/baseline/`) — an explicit, deliberate opt-in rather than the whole output dir.

**Script changes needed:** none for retention — behavior already matches the target. Optional polish: have `shoot.mjs` create `.screenshots/` if missing so a fresh clone works after the images are ignored.

## Documentation Findings

**Active / useful (keep):**
- `README.md` — project overview, setup, image-swap guide. Active.
- `SECURITY.md` — threat model + contact-form controls. Active, recently updated to match the hardened route.
- `AGENTS.md` / `CLAUDE.md` — agent/build instructions (`CLAUDE.md` just `@AGENTS.md`). Active, intentional.
- `.screenshots/README.md` — screenshot retention policy. Active.
- `tasks.md` — living implementation checklist. Active (trim completed noise over time, but not stale).

**Superseded / review:**
- `design-directions.md` — pre-build exploration of "three candidate visual identities." A direction has since been chosen and shipped (light surface, dark impact sections, Engineering section removed, real project imagery). This reads as a **decision now made** → candidate to archive under `docs/` or delete. **Review** (don't remove without your call — it may hold rationale worth keeping).

**No duplicates found:** there are no `redesign-*.plan.md` or repeated planning docs in the repo (implementation plans live outside the repo under `~/.claude/plans/`).

**Proposed final docs structure:**
```
README.md                         # setup + usage
SECURITY.md                       # security posture
AGENTS.md / CLAUDE.md             # agent/build instructions
tasks.md                          # implementation checklist (prune completed)
docs/
  repository-hygiene-audit.md     # this report
  design-directions.md            # (optional) move here if kept for history
.screenshots/README.md            # screenshot policy
```

## Safe Cleanup Plan

_Do not run yet — listed for approval._

### 1. Safe to run automatically (low risk, reversible)
Add ignore rules so generated/local files stop reappearing (keeps the script + README tracked):
```bash
cat >> .gitignore <<'EOF'

# Local agent tooling (not part of the product)
/.agents/
/.claude/
skills-lock.json

# Generated screenshots — keep shoot.mjs + README, ignore the images
/.screenshots/*.png
EOF
```
Track the required new source, tests, config, docs, and assets:
```bash
git add lib/origin.ts lib/client-ip.ts lib/rate-limit.ts lib/turnstile.ts lib/motion.ts \
        components/motion/ lib/__tests__/ app/api/contact/__tests__/ vitest.config.ts \
        public/images/forkandflower.png public/images/clark-spine.png \
        .screenshots/shoot.mjs .screenshots/README.md \
        docs/repository-hygiene-audit.md
```

### 2. Requires my review (decision first)
- **Screenshot commit policy:** ignore-only (recommended) vs. commit a curated `.screenshots/baseline/`.
- **`design-directions.md`:** keep (move to `docs/`) vs. delete as superseded.
- **Local tooling:** gitignore only (recommended) vs. also delete `.agents/`, `.claude/`, `skills-lock.json` from disk.
```bash
# only if you choose to DELETE local tooling from disk:
# rm -rf .agents .claude skills-lock.json
# only if archiving the design doc:
# git mv design-directions.md docs/design-directions.md
```

### 3. Do NOT run without explicit confirmation (destructive)
```bash
# Deletes all generated screenshots (regenerable with `npm run screenshots`):
# rm -f .screenshots/*.png
# Finalize the already-pending source deletions (intentional refactor):
# git rm components/sections/Engineering.tsx data/engineering.ts \
#        public/images/clark-spine.svg public/images/fork-and-flower.svg
```

## Notes on "generated artifacts reappearing"
Root cause: `.gitignore` covers `/.next/`, `node_modules`, env files, and build output, but **not** `.screenshots/*.png`, `.agents/`, `.claude/`, or `skills-lock.json`. Adding the entries in step 1 stops the recurring untracked noise while preserving the tooling that is genuinely useful (`shoot.mjs`, its README).
