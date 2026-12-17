/**
 * Visual review of the client-work imagery: homepage Work section and both
 * case studies, in Chromium and WebKit at phone, tablet, desktop and the
 * 1512px Safari width.
 *
 * Writes, per browser and width:
 *   <page>-<anchor>-<browser>-<width>.png   viewport at actual display size
 *   <page>-full-<browser>-<width>.png       full-page scroll
 *
 * Usage:
 *   npm run dev
 *   node scripts/review-work.mjs docs/imagery-review/after
 *   URL=http://localhost:3001 node scripts/review-work.mjs <out-dir>
 *
 * Optional: CHROMIUM_PATH=…  BROWSERS=chromium,webkit  WIDTHS=390,768,1440,1512
 */
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium, webkit } from "playwright";

const outDir = resolve(process.argv[2] || "docs/imagery-review/after");
const base = process.env.URL || "http://localhost:3000";
const browsers = (process.env.BROWSERS || "chromium,webkit").split(",");
const widths = (process.env.WIDTHS || "390,768,1440,1512").split(",").map(Number);
const heights = { 390: 844, 768: 1024, 1440: 900, 1512: 860 };

// Each anchor is scrolled to the top of the viewport, below the sticky nav.
// `offset` shifts the scroll so a transition between sections is in view.
const pages = [
  {
    name: "home",
    path: "/",
    anchors: [
      { name: "work", selector: "#work" },
      { name: "work-figure", selector: "#work figure, #work .shot", offset: -120 },
      { name: "clark", selector: "#work article", offset: -40 },
    ],
  },
  {
    name: "case-fork-and-flower",
    path: "/work/fork-and-flower-designs",
    anchors: [
      { name: "lead", selector: "#case-title" , offset: -60 },
      { name: "decisions", selector: 'section[aria-labelledby="decisions-title"]' },
      { name: "evidence", selector: 'section[aria-labelledby="evidence-title"]', offset: -500 },
    ],
  },
  {
    name: "case-clark-spine",
    path: "/work/clark-spine",
    anchors: [
      { name: "lead", selector: "#case-title", offset: -60 },
      { name: "decisions", selector: 'section[aria-labelledby="decisions-title"]' },
      { name: "evidence", selector: 'section[aria-labelledby="evidence-title"]', offset: -500 },
    ],
  },
];

const engines = { chromium, webkit };

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Walk the page so lazy images load and scroll reveals run.
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    await Promise.all(
      [...document.images].map((img) =>
        img.complete ? null : new Promise((r) => img.addEventListener("load", r, { once: true })),
      ),
    );
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
}

mkdirSync(outDir, { recursive: true });

for (const engine of browsers) {
  // CHROMIUM_PATH optionally points at an already-installed Chromium build,
  // as in .screenshots/shoot.mjs.
  const browser = await engines[engine].launch({
    executablePath: engine === "chromium" ? process.env.CHROMIUM_PATH || undefined : undefined,
  });
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: heights[width] ?? 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    for (const target of pages) {
      await page.goto(base + target.path, { waitUntil: "networkidle" });
      await settle(page);
      for (const anchor of target.anchors) {
        const el = page.locator(anchor.selector).first();
        if (!(await el.count())) continue;
        await el.evaluate((node, offset) => {
          const nav = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
          const top = node.getBoundingClientRect().top + window.scrollY - nav + offset;
          window.scrollTo(0, Math.max(0, top));
        }, anchor.offset ?? 0);
        await page.waitForTimeout(700);
        await page.screenshot({
          path: join(outDir, `${target.name}-${anchor.name}-${engine}-${width}.png`),
        });
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      await page.screenshot({
        path: join(outDir, `${target.name}-full-${engine}-${width}.png`),
        fullPage: true,
      });
    }
    await context.close();
    console.log(`${engine} ${width} done`);
  }
  await browser.close();
}
