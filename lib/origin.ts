/**
 * Origin / CSRF enforcement for state-changing form posts.
 *
 * The contact flow uses no cookies or authenticated state, so a token-based
 * CSRF scheme is unnecessary; strict same-origin enforcement is the control.
 * We reject:
 *   - requests whose `Sec-Fetch-Site` clearly marks them cross-site
 *   - requests whose `Origin` (or `Referer` fallback) host is not allow-listed
 * There is no wildcard policy.
 */

const isDev = process.env.NODE_ENV !== "production";

/** Hosts permitted to submit the form. */
function allowedHosts(selfHost: string | null): Set<string> {
  const hosts = new Set<string>();

  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (site) {
    try {
      hosts.add(new URL(site).host);
    } catch {
      /* ignore malformed config */
    }
  }

  // Optional comma-separated extra origins (e.g. an intentional preview domain).
  const extra = process.env.CONTACT_ALLOWED_ORIGINS;
  if (extra) {
    for (const entry of extra.split(",")) {
      const trimmed = entry.trim();
      if (!trimmed) continue;
      try {
        hosts.add(new URL(trimmed).host);
      } catch {
        hosts.add(trimmed);
      }
    }
  }

  // The request's own Host is same-origin by definition — a safe baseline that
  // keeps the form working on the deployed domain without extra config.
  if (selfHost) hosts.add(selfHost);

  return hosts;
}

export function isAllowedOrigin(request: Request): boolean {
  // Fetch-metadata: reject clearly cross-site requests when the hint is present.
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (
    secFetchSite &&
    secFetchSite !== "same-origin" &&
    secFetchSite !== "same-site" &&
    secFetchSite !== "none"
  ) {
    return false;
  }

  const candidate =
    request.headers.get("origin") || request.headers.get("referer");
  if (!candidate) return false;

  let host: string;
  try {
    host = new URL(candidate).host;
  } catch {
    return false;
  }

  // Localhost is allowed only in development.
  if (isDev && (/^localhost(:\d+)?$/.test(host) || /^127\.0\.0\.1(:\d+)?$/.test(host))) {
    return true;
  }

  return allowedHosts(request.headers.get("host")).has(host);
}
