# Security

This document describes the security posture of the SiSa portfolio website.
It is a public marketing site, so controls are scoped proportionately to the
site's real risk profile, using the OWASP Top 10 and OWASP ASVS Level 1 as
practical baselines.

This site has **not** undergone an independent security assessment. It is not
described as "unhackable," "fully secure," or "enterprise-grade."

## Threat model

The site is primarily static marketing content with no authentication, no
database, and no user accounts. The meaningful attack surface is:

1. **The contact form** (public, untrusted input) — the highest-risk feature.
   It POSTs to `/api/contact`, which is the server-side trust boundary and
   delivers via Resend and/or Slack. It is guarded by origin/CSRF + fetch-metadata
   checks, content-type and size limits, a distributed rate limit (Upstash Redis,
   with an in-memory fallback), a server-checked honeypot, gated Cloudflare
   Turnstile verification, and strict Zod validation (unknown fields and control
   characters rejected). Providers are only called after every control passes.
2. **Third-party integrations** (Resend email, Slack webhook) — best-effort and
   configured via environment variables; failures are logged, never exposed.
3. **Client-side content injection (XSS)** — mitigated by never rendering
   untrusted input as HTML and by a restrictive Content Security Policy.
4. **Supply chain** — mitigated by a committed lockfile and dependency audits.

Out of scope (by design): payment processing, file uploads, user authentication.

## Data the site collects

- **Currently:** none. No analytics, cookies, fingerprinting, session replay,
  or trackers are shipped.
- **Through the contact form**, only what is needed to respond to an inquiry:
  first and last name, email, business/organization (optional), area of interest,
  and message. This is delivered to the business inbox and/or Slack and is not
  stored by the site.

## Data the site does NOT collect

Passwords, payment information, government IDs, health information, precise
location, advertising identifiers, or any sensitive personal data. No invasive
analytics or third-party trackers are included by default.

## Contact form protections

Implemented in [`app/api/contact/route.ts`](./app/api/contact/route.ts),
[`lib/email.ts`](./lib/email.ts), and [`lib/slack.ts`](./lib/slack.ts):

- [x] Server-side validation with Zod, `.strict()` (unknown fields rejected).
      The schema is shared in [`lib/validation.ts`](./lib/validation.ts).
- [x] Length limits, normalized/validated email, and control-character rejection
      on all text fields; area of interest constrained to a server-side enum.
- [x] Honeypot field checked server-side (tripped → silently accepted, no-op).
- [x] Origin/CSRF allowlist plus `Sec-Fetch-Site` rejection of cross-site posts.
- [x] Reject unexpected HTTP methods (405) and content types (415); enforce a
      payload size limit (declared + actual).
- [x] Cloudflare Turnstile, verified **server-side**, gated on `TURNSTILE_SECRET_KEY`
      and failing closed when configured ([`lib/turnstile.ts`](./lib/turnstile.ts)).
- [x] Distributed rate limiting (Upstash Redis sliding window; in-memory
      fallback) keyed on the trusted client IP, returning `429` + `Retry-After`
      ([`lib/rate-limit.ts`](./lib/rate-limit.ts)).
- [x] Generic public error messages; sanitized logging with a request id only
      (no submission content, tokens, or secrets). `Cache-Control: no-store` on
      all contact responses.
- [x] No `dangerouslySetInnerHTML`; user content HTML-escaped in email bodies and
      Slack mrkdwn (including the fallback text), and email header values stripped
      of CR/LF with a fully server-controlled subject.
- [x] No file uploads or multipart payloads.

## Environment variable policy

- Secrets live only in environment variables and are never committed.
- `.env`, `.env.local`, and `.env.*` are git-ignored; only `.env.example`
  (names + comments, never values) is committed.
- Only `NEXT_PUBLIC_*` variables are exposed to the browser. Secrets (email
  provider keys, Turnstile secret, rate-limit tokens) must never use that prefix.
- Local, preview, and production environments should use separate values and
  separate third-party accounts where practical.

## Security headers (implemented)

Set for all routes in [`next.config.ts`](./next.config.ts):

- `Content-Security-Policy` — restrictive; `default-src 'self'`, `object-src
  'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`,
  `img-src 'self' data: blob:`, self-hosted fonts only. `upgrade-insecure-requests`
  in production.
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy` — camera, microphone, geolocation, and browsing-topics
  disabled.
- `Strict-Transport-Security` — enabled in production.
- `X-Powered-By` — disabled (`poweredByHeader: false`).

### CSP notes

- `script-src` and `style-src` currently include `'unsafe-inline'`. This is
  required by Next.js' inline bootstrap/RSC scripts and Framer Motion's inline
  style attributes without a nonce. A nonce-based CSP is a **deferred**
  hardening (see below); it requires dynamic rendering via a proxy and is
  disproportionate for a fully static site today.
- No wildcard (`*`) sources are used. Remote SVG rendering and
  `dangerouslyAllowSVG` are **not** enabled. Local placeholder SVGs are served
  as `<img>`, which cannot execute scripts.

## Images

`images.remotePatterns` is empty — arbitrary remote image optimization is
disallowed. All project visuals are local assets.

## Third-party services

The contact form integrates the following, each chosen for a specific need and
least-privilege access. All are optional and configured via environment
variables; the form degrades gracefully when one is absent.

| Service               | Why                          | Notes                       |
| --------------------- | ---------------------------- | --------------------------- |
| Resend                | Deliver contact messages     | Server-only API key         |
| Slack (webhook)       | Lead + delivery-failure alert| Server-only webhook URL     |
| Cloudflare Turnstile  | Bot protection               | Verified server-side; gated |
| Upstash Redis         | Distributed rate limiting    | Serverless-safe; in-memory fallback |

Any future CSP exception for a third-party service will be documented with the
service, the exact origin added, why it is necessary, and whether a safer
integration exists.

## Dependency management

- The lockfile (`package-lock.json`) is committed.
- Dependencies are kept reasonably current and audited (`npm audit`) before
  release. Practical critical/high-severity issues are resolved before shipping.

### Known dependency note

`npm audit` reports a **moderate**, transitive `postcss` advisory
(GHSA-qx2v-qp2m-jg93) pulled in by Next.js — counted twice (the `postcss`
package and Next's dependency on it). The only offered "fix" downgrades
Next.js to a v9 release (a major, breaking regression), so it is not applied.
The advisory concerns XSS via CSS stringify output, which this project does not
do with untrusted input, so it is not exploitable here. It will clear when
Next.js updates its bundled `postcss`.

## How to report a security issue

Please email **security@sisasolutions.com** with details and reproduction steps.
Do not open a public issue for security reports. We aim to acknowledge reports
promptly.

## Known limitations / deferred controls

- Contact form delivery (Resend + Slack), gated Turnstile, and distributed rate
  limiting are wired. Turnstile and Upstash activate once their keys are set in
  the environment; until then the form runs with honeypot + origin + in-memory
  rate limiting.
- Nonce-based CSP (removing `'unsafe-inline'`) is deferred.
- No automated dependency/CI security scanning is configured yet.
- No independent security assessment has been performed.
