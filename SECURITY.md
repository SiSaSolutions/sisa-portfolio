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
   It is currently **inert** (does not send email) and will only be enabled
   once the controls in "Contact form protections" are implemented and verified.
2. **Third-party integrations** (email delivery, bot protection, rate limiting)
   — deferred; none are wired yet.
3. **Client-side content injection (XSS)** — mitigated by never rendering
   untrusted input as HTML and by a restrictive Content Security Policy.
4. **Supply chain** — mitigated by a committed lockfile and dependency audits.

Out of scope (by design): payment processing, file uploads, user authentication.

## Data the site collects

- **Currently:** none. No analytics, cookies, fingerprinting, session replay,
  or trackers are shipped.
- **When the contact form is enabled**, it will collect only what is needed to
  respond to an inquiry: name, email, business/organization (optional), project
  type, budget range, and message.

## Data the site does NOT collect

Passwords, payment information, government IDs, health information, precise
location, advertising identifiers, or any sensitive personal data. No invasive
analytics or third-party trackers are included by default.

## Contact form protections (required before enabling delivery)

The form is intentionally not connected to email delivery. Before it is enabled,
all of the following must be implemented and verified:

- [ ] Server-side validation with Zod (client validation is not sufficient).
      The schema is shared today in [`lib/validation.ts`](./lib/validation.ts).
- [ ] Allowlists, length limits, and normalized/validated email addresses.
- [ ] Honeypot field (already present in the schema) checked server-side.
- [ ] Cloudflare Turnstile (or equivalent), verified **server-side**.
- [ ] Persistent, serverless-safe rate limiting by IP (not in-memory).
- [ ] Same-origin / allowed-origin checks on submissions.
- [ ] Reject unexpected HTTP methods and content types; enforce a payload size
      limit.
- [ ] Generic public error messages; minimal, sanitized server-side logging
      (no full submissions or secrets logged).
- [ ] No `dangerouslySetInnerHTML`; user content escaped before use in any email.
- [ ] No file uploads.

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

None are active. When the contact form is enabled, the following are planned,
each chosen for a specific need and least-privilege access:

| Service               | Why                          | Notes                       |
| --------------------- | ---------------------------- | --------------------------- |
| Email provider (e.g. Resend) | Deliver contact messages | Server-only API key         |
| Cloudflare Turnstile  | Bot protection               | Verified server-side        |
| Upstash Redis (or similar) | Persistent rate limiting | Serverless-safe             |

Any future CSP exception for a third-party service will be documented with the
service, the exact origin added, why it is necessary, and whether a safer
integration exists.

## Dependency management

- The lockfile (`package-lock.json`) is committed.
- Dependencies are kept reasonably current and audited (`npm audit`) before
  release. Practical critical/high-severity issues are resolved before shipping.

### Known dependency note

`npm audit` reports one **moderate**, transitive `postcss` advisory
(GHSA-qx2v-qp2m-jg93) pulled in by Next.js. The only offered "fix" downgrades
Next.js to a v9 release (a major, breaking regression), so it is not applied.
The advisory concerns XSS via CSS stringify output, which this project does not
do with untrusted input, so it is not exploitable here. It will clear when
Next.js updates its bundled `postcss`.

## How to report a security issue

Please email **security@sisasolutions.com** with details and reproduction steps.
Do not open a public issue for security reports. We aim to acknowledge reports
promptly.

## Known limitations / deferred controls

- Contact form email delivery, Turnstile, and rate limiting are not yet wired
  (the form is inert).
- Nonce-based CSP (removing `'unsafe-inline'`) is deferred.
- No automated dependency/CI security scanning is configured yet.
- No independent security assessment has been performed.
