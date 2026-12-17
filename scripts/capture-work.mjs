/**
 * Captures candidate screenshots of client work for the Work section and the
 * /work/[slug] case studies, straight from the real client interfaces.
 *
 * Every candidate is clipped to section boundaries (never mid-control), shot
 * at 2x after fonts, images and transitions settle, with reduced motion, the
 * Next.js dev indicator hidden and third-party chat/analytics blocked so no
 * widget lands in the frame. Nothing is written to the client applications.
 *
 * Usage:
 *   # Fork & Flower is captured from the live site. Clark Spine is in
 *   # development: run it locally (in its own repo) on port 3100 first.
 *   node scripts/capture-work.mjs <out-dir> [candidate-name …]
 *
 * Optional: FF_URL, CLARK_URL, CHROMIUM_PATH.
 * Chosen files are copied by hand into public/images/work/ and described in
 * data/projects.ts with their pixel dimensions.
 */
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const outDir = resolve(process.argv[2] || "work-candidates");
const only = process.argv.slice(3);
const FF = process.env.FF_URL || "https://www.forkandflowerdesigns.com";
const CLARK = process.env.CLARK_URL || "http://localhost:3100";

/**
 * Vertical extent [top, bottom] in page pixels, from the top of the first
 * element matching `from` to the bottom of the last matching `to`.
 * Elements are found by CSS selector, optionally narrowed by text.
 */
function span(from, to, { padTop = 0, padBottom = 0, x } = {}) {
  return async (page) =>
    page.evaluate(
      ({ from, to, padTop, padBottom, x }) => {
        const find = ({ sel, text, nth = 0, closest }) => {
          let els = [...document.querySelectorAll(sel)];
          if (text) els = els.filter((e) => e.textContent.trim().startsWith(text));
          let el = els[nth];
          if (el && closest) el = el.closest(closest);
          if (!el) throw new Error(`not found: ${sel} ${text ?? ""}`);
          return el.getBoundingClientRect();
        };
        const a = find(from);
        const b = find(to);
        const top = Math.max(0, Math.round(a.top + scrollY - padTop));
        const bottom = Math.round(b.bottom + scrollY + padBottom);
        const left = x ? x[0] : 0;
        const width = x ? x[1] - x[0] : document.documentElement.clientWidth;
        return { x: left, y: top, width, height: bottom - top };
      },
      { from, to, padTop, padBottom, x },
    );
}

/**
 * Gallery filter tabs through the bottom of the first `photos` grid images,
 * horizontally bounded by those images.
 */
function galleryRow({ pad, padBottom = 12, photos = 3, skip = 0, tabs: withTabs = true }) {
  return async (page) =>
    page.evaluate(
      ({ pad, padBottom, photos, skip, withTabs }) => {
        const tabs = [...document.querySelectorAll("button")].find((b) => /^all$/i.test(b.textContent.trim()));
        const imgs = [...document.querySelectorAll("main img, img")]
          .filter((i) => i.getBoundingClientRect().top > tabs.getBoundingClientRect().bottom)
          .slice(skip, photos)
          .map((i) => i.closest("button, a, div").getBoundingClientRect());
        const t = withTabs
          ? tabs.parentElement.getBoundingClientRect()
          : { top: Math.min(...imgs.map((r) => r.top)) };
        const left = Math.min(...imgs.map((r) => r.left)) - pad;
        const right = Math.max(...imgs.map((r) => r.right)) + pad;
        return {
          x: Math.max(0, Math.round(left)),
          y: Math.round(t.top + scrollY - pad),
          width: Math.round(Math.min(right, document.documentElement.clientWidth) - Math.max(0, left)),
          height: Math.round(Math.max(...imgs.map((r) => r.bottom)) - t.top + pad + padBottom),
        };
      },
      { pad, padBottom, photos, skip, withTabs },
    );
}

const top = { sel: "body" };

const candidates = [
  // ── Fork & Flower: homepage landscape ───────────────────────────────────
  {
    name: "ff-gallery-top",
    url: `${FF}/gallery`,
    viewport: [1440, 900],
    clip: span(top, { sel: "img", nth: 2, closest: "div" }, { padBottom: 56 }),
  },
  {
    name: "ff-gallery-tablescapes",
    url: `${FF}/gallery`,
    viewport: [1440, 900],
    before: (p) => p.getByRole("button", { name: /^tablescapes$/i }).click(),
    clip: span(top, { sel: "img", nth: 2, closest: "div" }, { padBottom: 56 }),
  },
  {
    name: "ff-gallery-island",
    url: `${FF}/gallery`,
    viewport: [1440, 900],
    before: (p) => p.getByRole("button", { name: /^island styling$/i }).click(),
    clip: span(top, { sel: "img", nth: 2, closest: "div" }, { padBottom: 56 }),
  },
  {
    // Filter tabs and the first full row of Ashley's event photographs.
    name: "ff-gallery-grid",
    url: `${FF}/gallery`,
    viewport: [1440, 900],
    clip: galleryRow({ pad: 48 }),
  },
  {
    // Small-display crop: the buffet and tablescape photographs only.
    name: "ff-gallery-grid-small",
    url: `${FF}/gallery`,
    viewport: [1440, 900],
    clip: galleryRow({ pad: 12, skip: 1, tabs: false }),
  },
  ...["all", "tablescapes", "island styling"].map((filter) => ({
    name: `ff-gallery-mobile-${filter.split(" ")[0]}`,
    url: `${FF}/gallery`,
    viewport: [390, 844],
    before: (p) => p.getByRole("button", { name: new RegExp(`^${filter}$`, "i") }).click(),
    clip: galleryRow({ pad: 20, photos: 2 }),
  })),
  {
    name: "ff-services-top",
    url: `${FF}/services`,
    viewport: [1440, 900],
    clip: span(top, { sel: "h3", text: "Tablescaping", closest: "[class*=space-y-20] > *" }, { padBottom: 72 }),
  },
  {
    name: "ff-home-services",
    url: `${FF}/`,
    viewport: [1440, 900],
    clip: span({ sel: "h2", text: "Our Services", closest: "section" }, { sel: "h2", text: "Our Services", closest: "section" }),
  },
  // ── Fork & Flower: case-study supporting views ──────────────────────────
  {
    name: "ff-services-tablescape-row",
    url: `${FF}/services`,
    viewport: [1440, 900],
    clip: span(
      { sel: "h3", text: "Tablescaping", closest: "[class*=space-y-20] > *" },
      { sel: "h3", text: "Tablescaping", closest: "[class*=space-y-20] > *" },
      { padTop: 40, padBottom: 40, x: [120, 1320] },
    ),
  },
  ...[1024, 900].map((w) => ({
    name: `ff-services-tablescape-row-${w}`,
    url: `${FF}/services`,
    viewport: [w, 900],
    clip: span(
      { sel: "h3", text: "Tablescaping", closest: "[class*=space-y-20] > *" },
      { sel: "h3", text: "Tablescaping", closest: "[class*=space-y-20] > *" },
      { padTop: 32, padBottom: 32 },
    ),
  })),
  {
    name: "ff-services-tablescape-mobile",
    url: `${FF}/services`,
    viewport: [390, 844],
    clip: span(
      { sel: "h3", text: "Tablescaping", closest: "[class*=space-y-20] > *" },
      { sel: "h3", text: "Tablescaping", closest: "[class*=space-y-20] > *" },
      { padTop: 20, padBottom: 20 },
    ),
  },
  {
    name: "ff-services-island-row",
    url: `${FF}/services`,
    viewport: [1440, 900],
    clip: span(
      { sel: "h3", text: "Island", closest: "[class*=space-y-20] > *" },
      { sel: "h3", text: "Island", closest: "[class*=space-y-20] > *" },
      { padTop: 56, padBottom: 56, x: [100, 1340] },
    ),
  },
  {
    name: "ff-services-mobile",
    url: `${FF}/services`,
    viewport: [390, 844],
    clip: span(top, { sel: "h3", text: "Tablescaping", closest: "[class*=space-y-20] > *" }, { padBottom: 40 }),
  },
  {
    name: "ff-inquiry-choices-mobile",
    url: `${FF}/inquiry`,
    viewport: [390, 844],
    clip: span(
      { sel: "h3, h2, legend, p", text: "What services" },
      { sel: "label", text: "The Full Home Experience" },
      { padTop: 20, padBottom: 20, x: [12, 316] },
    ),
  },
  {
    name: "ff-inquiry-choices-desktop",
    url: `${FF}/inquiry`,
    viewport: [1440, 900],
    clip: span(
      { sel: "h3, h2, legend, p", text: "What services" },
      { sel: "label", text: "The Full Home Experience" },
      { padTop: 32, padBottom: 32, x: [340, 1100] },
    ),
  },
  {
    name: "ff-inquiry-terms-mobile",
    url: `${FF}/inquiry`,
    viewport: [390, 844],
    clip: span(
      { sel: "h3, h2, legend, p", text: "Acknowledgements" },
      { sel: "label", text: "I understand this form" },
      { padTop: 28, padBottom: 28 },
    ),
  },
  // ── Clark Spine: homepage hero (header + hero + credential band) ────────
  ...[860, 900, 960].map((h) => ({
    name: `cs-hero-1440x${h}`,
    url: `${CLARK}/en`,
    viewport: [1440, h],
    clip: span(top, { sel: "#hero-heading", closest: "section" }),
  })),
  {
    name: "cs-hero-768",
    url: `${CLARK}/en`,
    viewport: [768, 1024],
    clip: span(top, { sel: "#hero-heading", closest: "section" }),
  },
  {
    name: "cs-hero-mobile",
    url: `${CLARK}/en`,
    viewport: [390, 844],
    clip: span(top, { sel: "#hero-heading", closest: "section" }),
  },
  // ── Clark Spine: how a patient finds information ────────────────────────
  ...["en", "es"].flatMap((lang) =>
    [1440, 1280, 1100].map((w) => ({
      name: `cs-patient-center-${lang}-${w}`,
      url: `${CLARK}/${lang}/patient-center`,
      viewport: [w, 900],
      clip: span(top, { sel: "h2", nth: 0, closest: "section" }, { padBottom: -48 }),
    })),
  ),
  ...["en", "es"].map((lang) => ({
    name: `cs-auto-callout-${lang}`,
    url: `${CLARK}/${lang}`,
    viewport: [1440, 900],
    clip: span({ sel: "section", nth: 1 }, { sel: "section", nth: 1 }),
  })),
  {
    // Small-display crop: header, Spanish page title and the first step.
    name: "cs-patient-center-es-small",
    url: `${CLARK}/es/patient-center`,
    viewport: [390, 844],
    clip: span(top, { sel: "a", text: "Programar una Cita", closest: "li" }, { padBottom: 8 }),
  },
  {
    name: "cs-patient-center-es-mobile",
    url: `${CLARK}/es/patient-center`,
    viewport: [390, 844],
    clip: span(top, { sel: "h2", nth: 0, closest: "section" }, { padBottom: -48 }),
  },
];

async function settle(page) {
  await page.addStyleTag({
    content: "nextjs-portal{display:none!important}*,*::before,*::after{caret-color:transparent!important}",
  });
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let y = 0; y < document.body.scrollHeight; y += 300) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
    // Wait for visible images; never hang on one that is lazy or hidden.
    const loaded = Promise.all(
      [...document.images]
        .filter((img) => img.getBoundingClientRect().width > 0)
        .map((img) =>
          img.complete && img.naturalWidth
            ? null
            : new Promise((r) => {
                img.addEventListener("load", r, { once: true });
                img.addEventListener("error", r, { once: true });
              }),
        ),
    );
    await Promise.race([loaded, new Promise((r) => setTimeout(r, 10_000))]);
    await document.fonts.ready;
  });
  await page.waitForTimeout(1200);
}

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });

for (const c of candidates) {
  if (only.length && !only.includes(c.name)) continue;
  const [width, height] = c.viewport;
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  // No chat bubble, consent or analytics in the frame.
  await context.route(/reviewwave|alohaa?\b|_vercel\/(insights|speed-insights)|va\.vercel-scripts/i, (r) =>
    r.abort(),
  );
  const page = await context.newPage();
  page.setDefaultTimeout(30_000);
  try {
    await page.goto(c.url, { waitUntil: "networkidle", timeout: 90_000 });
    if (c.before) {
      await c.before(page);
      await page.waitForTimeout(800);
    }
    await settle(page);
    const clip = await c.clip(page);
    await page.screenshot({ path: join(outDir, `${c.name}.jpg`), type: "jpeg", quality: 86, clip, fullPage: true });
    console.log(`${c.name}  ${clip.width * 2}x${clip.height * 2}`);
  } catch (err) {
    console.log(`${c.name}  FAILED  ${err.message.split("\n")[0]}`);
  }
  await context.close();
}
await browser.close();
