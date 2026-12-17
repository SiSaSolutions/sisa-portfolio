# Client imagery review: December 2026

This folder records the review of the Selected Work and `/work/[slug]` imagery. None of it is served: it sits outside `public/`.

| File | What it is |
| --- | --- |
| `contact-sheet.png` | Every candidate at the width it occupies in SiSa, with the visible decision. The chosen views are outlined. |
| `safari-before-after.png` | The two supplied Safari problem views beside the same scroll positions after the change (WebKit, 1512px). |
| `reference/` | The two supplied Safari screenshots, unchanged. |
| `before/`, `after/` (local only, git-ignored) | `<page>-<anchor>-<browser>-<width>.png` at the actual display size, plus `<page>-full-…` full-page scrolls. Chromium and WebKit at 390, 768, 1440 and 1512px. `before/` also keeps the five retired JPEGs. Regenerate `after/` with `scripts/review-work.mjs`. The retired JPEGs were never committed, so this local folder is their only copy. |

To regenerate: run the client sites (Clark Spine locally on :3100), then run `node scripts/capture-work.mjs <dir> [names…]` to capture candidates and `node scripts/review-work.mjs <dir>` (with `URL=` the SiSa dev server) to capture the review shots. Set `CHROMIUM_PATH` if Playwright's pinned Chromium isn't installed.

## Selections

**Fork & Flower homepage, one landscape: the gallery** (`fork-and-flower-gallery.jpg`). It shows the filter tabs and the first full row of Ashley's real events: an arrangement, a candlelit buffet and a dressed table. The scene is coherent and recognisable at 681px. It sits beside "The goal" and supports decision 01 (her work sets the tone). On phones, `…-gallery-small.jpg` shows only the buffet and the table, split at the grid gap.
- Alternatives: the home "Our Services" row has a strong layout, but its body copy is unreadable at this size and it repeats the case study's services view. The services and gallery page tops spend half the frame on the beige title band. The Tablescapes filter shows only florals, with no complete table.

**Fork & Flower case study, decision 02: services page row** (`fork-and-flower-services-tablescaping.jpg`). A tablescape photograph sits beside the "Tablescaping Styling" offer it sells, which shows how the services page connects a setup to an offering. It was captured at a 1024px viewport so the offer name stays readable in the 637px column. On phones, `…-services-small.jpg` shows the same row stacked.
- Alternatives: the same row captured at 1440px (its text shrinks to about 6px), and the Island & Buffet row (a weaker photo at this size).

**Fork & Flower case study, decision 03: inquiry options** (`fork-and-flower-inquiry-options.jpg`, 256px beside the text). This is a complete group of controls, from "What services…" through the last package, captured from the phone layout and cropped to the text width so labels render at about 11px. The bottom inquiry screenshot is gone; the written explanation stays.
- Alternatives: the Acknowledgements group (complete, but it explains less) and the desktop form groups (labels around 5px).

**Clark Spine lead, on the homepage and in the case study: the real homepage hero** (`clark-spine-home.jpg`). Captured at 1440×900 above the `desk-short` threshold (850px tall), so `.hero-fit` lays out the header, eyebrow, headline, CTAs and credential band at its default spacing in one block. On phones, `…-home-small.jpg` is the 390px hero through the credential band. "In development" remains in the surrounding text, and no preview link was added.
- Alternatives: 1440×860 (`desk-short` compaction, also balanced), 1440×960 (more empty gradient) and 768px (smaller type at phone width).

**Clark Spine case study, decision 02 (bilingual): Spanish Patient Center** (`clark-spine-patient-center-es.jpg`). ES is selected in the header switch, with "Prepárese para su visita" and the two first-visit steps. One image shows both how a patient finds first-visit information and that it exists in Spanish. The switch swaps only the locale segment of the current path (`LanguageSelector.tsx`), as the caption says. It was captured at 1280px, the narrowest width that keeps the desktop nav and EN/ES switch. On phones, `…-patient-center-es-phone.jpg` ends cleanly at the first card's edge.
- Alternatives: matched EN/ES pairs of the Patient Center and of the auto-accident callout. At about 300px each, the step text falls to about 4px, so both are illegible. The "What we treat" cards and the four-step strip were retired.

Decisions without a figure (F&F 01; Clark 01 and 03) have no image of their own. Clark 03 still describes the four-step overview in text.

## Clark Spine claims to resolve before public release

The hero image reproduces two claims that `client-apps/clark-spine/UNVERIFIED.md` still lists as open:
1. **"Accepting new patients · Clark, NJ"** (eyebrow): item 5 is not yet confirmed with the practice.
2. **"MRI Qualified"** (provider line): item 9 is pending Dr. Garabo's sign-off.

The other hero facts are recorded there as confirmed: Dr. James Garabo, DC; Trauma Qualified; Palmer College of Chiropractic; NJ license MCO-3710; established 1991; 35+ years. The phone number is the public office line. None of the captures shows patient records or private information. If either claim changes, recapture with `node scripts/capture-work.mjs <dir> cs-hero-1440x900 cs-hero-mobile`.

## Checks

- `npm test` (35 passed), `npm run lint` (clean), `npm run build` (passes), and `npm run screenshots` refreshed `.screenshots/`.
- In both engines at 390, 768 and 1512px, every work image renders at its file's aspect ratio, and phones get the small crop.
- The two Safari problems are resolved; see `safari-before-after.png`.
- Not checked: real Safari on a device. WebKit was Playwright's build 2311, installed for this review. Not checked: the production image CDN, since nothing was deployed.
