# Portfolio v2 redesign: verification

These checks ran on 17 December 2026 against `npm run build` and `next start` on localhost:3000, on branch `portfolio-v2`. Nothing in this branch has been committed or deployed yet.

## Repository checks

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| `npm run lint` | Clean |
| `npm test` | 35 of 35 tests pass, including a new test that rejects the retired "local technology support" interest |
| `npm run build` | Compiles and generates 11 static pages |
| `npm run screenshots` | 28 captures in `.screenshots/`. Set `CHROMIUM_PATH` if Playwright's pinned browser isn't installed. |

## How soon visitors see the work

The table gives the top edge of the first project image, in pixels from the top of the page.

| Viewport | Before | After | In the first view? |
|---|---|---|---|
| 1440 × 900 | 5901 | 510 | Yes |
| 768 × 1024 | 8158 | 576 | Yes |
| 390 × 844 | 9410 | 635 | Yes (the top 209 px show on first load; the first scroll reveals the rest) |

Before the redesign, the work was the sixth section on the page.

## Browser checks (Playwright, Chromium)

Viewport widths tested: 320, 375, 390, 640, 767, 768, 1023, 1024, 1279 and 1440.

- **Horizontal overflow:** none on any route at any width.
- **Images:** none broken.
- **Removed text:** no placeholder or banned text found ("coming soon", LinkedIn placeholder, sample testimonial, tech support).
- **Layout shift (CLS):** 0 on the homepage at every width.
- **Links:**
  - Every internal link and anchor returns 200 and its target exists.
  - `forkandflowerdesigns.com` and `github.com/SiSaSolutions` return 200.
  - The 404 route returns 404.
- **Header surface:** 384 samples, 0 mismatches. Samples covered:
  - scrolling down and back up across every boundary,
  - deep links to `#work`, `#about`, `#services` and `#contact`,
  - opening a case study and returning with `history.back()`.
- **Keyboard:**
  - Tab order is logical: skip link, nav, hero, work, services, contact form, footer.
  - Focus is visible on both surfaces.
  - The mobile menu moves focus to its first link and makes the page behind it inert. Escape closes it and returns focus to the toggle. Choosing a link closes it and scrolls to the section.
- **JavaScript off, JavaScript delayed 5 s, and reduced motion:** in all three cases the headline, the hero project image and Ashley's quote render at opacity 1 and in view. Content never waits on animation.

### Contact form

The `/api/contact` endpoint was stubbed during these tests, so no real inquiry was sent.

- A package call-to-action preselects the matching interest.
- Submitting the empty form shows an error on each required field, sets `aria-invalid` and focuses the first invalid field.
- An invalid email address shows its own error message.
- While a request is in flight, the button is disabled and reads "Sending…".
- Server errors show an alert with the email fallback:
  - a 500 response shows "Something went wrong",
  - a 429 response shows "Too many attempts",
  - a network abort shows "Network error".
- A 200 response shows the success panel (`role="status"`) and moves focus to its heading.
- Filling the honeypot field results in 0 API calls.

### Content Security Policy

No CSP violations on any route. Zod v4 was probing `new Function` against the CSP; `z.config({ jitless: true })` in `lib/validation.ts` stops the probe.

## Contrast (WCAG 2.2 AA)

Every token pair passes on both surfaces. Text requires at least 4.5:1. Buttons, borders and focus rings require at least 3:1.

| Pair | Ivory | Midnight |
|---|---|---|
| Body text on canvas | 14.24:1 | 15.86:1 |
| Muted text on canvas | 6.90:1 | 9.48:1 |
| Link on canvas | 6.16:1 | 9.53:1 |
| Button text on button | 6.41:1 | 9.53:1 |
| Button text on button hover | 9.28:1 | 12.35:1 |
| Focus ring on canvas | 6.16:1 | 9.53:1 |
| Input border on field | 4.14:1 | 4.34:1 |
| Error text | 6.81:1 | 9.48:1 |
| Success text | 5.97:1 | 10.38:1 |
| Disabled text | 6.98:1 | 6.82:1 |

## Lighthouse 12.8.2

Test conditions:

- Local `next start` on a Mac.
- Default simulated throttling:
  - Mobile: 150 ms RTT, 1.6 Mbps, 4× CPU slowdown.
  - Desktop: 40 ms RTT, 10 Mbps, no CPU slowdown.

These are lab scores, not measurements from real users.

| Preset | Route | Performance | Accessibility | Best Practices | SEO | LCP |
|---|---|---|---|---|---|---|
| Mobile | `/` | 91 | 100 | 100 | 100 | 3.5 s |
| Mobile | `/work/fork-and-flower-designs` | 96 | 100 | 100 | 100 | 2.9 s |
| Mobile | `/work/clark-spine` | 96 | 100 | 100 | 100 | 2.9 s |
| Mobile | `/privacy` | 97 | 100 | 100 | 100 | 2.6 s |
| Desktop | All four routes | 100 | 100 | 100 | 100 | 0.5–0.7 s |

- CLS is 0 and TBT is 0 ms on every route.
- Lighthouse ran before two late changes: the disabled-state color and the placement of the "next project" arrow. Neither change affects loading.

## Not verified

- **Email delivery:** never tested end to end, because every form test was stubbed. In addition, `sisasolutions.com` publishes a null MX record, so `hello@sisasolutions.com` cannot receive mail as configured.
- **Real devices and browsers:** no physical phones, and no Safari or Firefox.
- **Usability:** the test is proposed only. See `docs/usability-test.md`.
