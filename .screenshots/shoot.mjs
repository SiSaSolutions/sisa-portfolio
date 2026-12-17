import { readdirSync, unlinkSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

/**
 * Single source of truth for app screenshots.
 *
 * Retention rule: there is exactly ONE current screenshot per target, where a
 * target is a (section|state) × breakpoint pair. Filenames are stable and
 * deterministic — `{target}-{breakpoint}.png` — never timestamped, hashed, or
 * suffixed. Because every capture writes to a fixed path, a rerun OVERWRITES
 * the previous image in place instead of adding a new one. After capturing,
 * any PNG that is not part of the canonical target set (i.e. a leftover from an
 * older naming scheme) is pruned, so the directory can never accumulate
 * duplicates.
 *
 * Distinct targets are preserved by design: each route/section, each breakpoint
 * (desktop/tablet/mobile), and each explicitly configured state below gets its
 * own stable file.
 *
 * Usage:
 *   1. Start the app:      npm run dev            (or set URL=https://… for prod)
 *   2. Capture:            npm run screenshots
 *   Clean up only (no browser needed):
 *                          npm run screenshots:prune
 */

const OUT_DIR = dirname(fileURLToPath(import.meta.url));
const url = process.env.URL || "http://localhost:3000";

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

// Homepage sections. Each (section × breakpoint) is one stable target.
const sections = [
  ["hero", "#top"],
  ["work", "#work"],
  ["about", "#about"],
  ["services", "#services"],
  ["contact", "#contact"],
];

// Other routes, captured full-page per breakpoint.
const routes = [
  ["case-fork-and-flower", "/work/fork-and-flower-designs"],
  ["case-clark-spine", "/work/clark-spine"],
  ["privacy", "/privacy"],
];

// Explicitly configured extra states (theme / motion). Add intentionally only —
// each entry is preserved as its own stable file and never treated as a
// duplicate of the default captures.
const states = [
  { name: "home-reduced-motion", viewport: "desktop", reducedMotion: "reduce" },
];

/** The complete set of canonical filenames this script owns. */
function canonicalFiles() {
  const files = new Set();
  for (const vp of viewports) {
    files.add(`home-${vp.name}.png`);
    for (const [name] of sections) files.add(`${name}-${vp.name}.png`);
    for (const [name] of routes) files.add(`${name}-${vp.name}.png`);
  }
  for (const s of states) files.add(`${s.name}.png`);
  return files;
}

/** Delete any PNG that is not a canonical target (legacy / renamed captures). */
function pruneLegacy(keep) {
  let pruned = 0;
  for (const file of readdirSync(OUT_DIR)) {
    if (!file.endsWith(".png")) continue; // never touch scripts / docs
    if (keep.has(file)) continue;
    unlinkSync(join(OUT_DIR, file));
    console.log(`pruned legacy screenshot: ${file}`);
    pruned++;
  }
  return pruned;
}

const keep = canonicalFiles();

// `--prune-only` removes legacy duplicates without launching a browser.
if (process.argv.includes("--prune-only")) {
  const removed = pruneLegacy(keep);
  console.log(`prune-only: removed ${removed} legacy screenshot(s)`);
  process.exit(0);
}

async function fireReveals(page) {
  // Scroll through the page so every reveal-on-scroll animation has fired.
  await page.evaluate(async () => {
    // Instant scrolling, so captures never land mid smooth-scroll.
    document.documentElement.style.scrollBehavior = "auto";
    const step = window.innerHeight / 2;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
}

// Import Playwright lazily so `--prune-only` works without it installed.
const { chromium } = await import("playwright");
// CHROMIUM_PATH optionally points at an already-installed Chromium build.
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
});

// Default captures: full page + each section, per breakpoint.
for (const vp of viewports) {
  const page = await browser.newPage({
    viewport: { width: vp.width, height: vp.height },
  });
  await page.goto(url, { waitUntil: "networkidle" });
  await fireReveals(page);

  await page.screenshot({
    path: join(OUT_DIR, `home-${vp.name}.png`),
    fullPage: true,
    animations: "disabled",
  });

  for (const [name, path] of routes) {
    await page.goto(new URL(path, url).href, { waitUntil: "networkidle" });
    await fireReveals(page);
    await page.screenshot({
      path: join(OUT_DIR, `${name}-${vp.name}.png`),
      fullPage: true,
      animations: "disabled",
    });
  }
  await page.goto(url, { waitUntil: "networkidle" });
  await fireReveals(page);

  // Hide the fixed header for per-section shots: as a fixed element it would
  // otherwise float across the middle of a tall section's element screenshot.
  // (The full `home-*` capture above keeps the nav.)
  await page.addStyleTag({ content: "header { display: none !important; }" });

  for (const [name, selector] of sections) {
    const el = page.locator(selector);
    try {
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await el.screenshot({
        path: join(OUT_DIR, `${name}-${vp.name}.png`),
        animations: "disabled",
      });
    } catch (e) {
      console.error(`skip ${name}@${vp.name}: ${e.message}`);
    }
  }
  await page.close();
}

// Explicitly configured states.
for (const state of states) {
  const vp = viewports.find((v) => v.name === state.viewport) ?? viewports[0];
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: state.reducedMotion,
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await page.screenshot({
    path: join(OUT_DIR, `${state.name}.png`),
    fullPage: true,
    animations: "disabled",
  });
  await context.close();
}

await browser.close();

// Remove anything outside the canonical set so no duplicates linger.
const pruned = pruneLegacy(keep);
console.log(
  `done — ${keep.size} canonical screenshots current${pruned ? `, ${pruned} legacy removed` : ""}`,
);
