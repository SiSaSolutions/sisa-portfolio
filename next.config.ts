import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

/**
 * Content Security Policy.
 *
 * The site self-hosts its fonts (via `next/font`) and ships no third-party
 * scripts, so the policy can stay tight. `'unsafe-inline'` is required for:
 *  - style attributes set by Framer Motion and inline critical CSS
 *  - Next.js' inline bootstrap / RSC payload scripts (no nonce without a proxy)
 * In development, Turbopack's HMR needs `'unsafe-eval'` and websocket access.
 *
 * A nonce-based `script-src` is a documented, deferred hardening (see SECURITY.md);
 * it would require dynamic rendering via a proxy and is disproportionate for a
 * fully static marketing site.
 */
const csp = [
  `default-src 'self'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  `object-src 'none'`,
  `img-src 'self' data: blob:`,
  `font-src 'self'`,
  // Cloudflare Turnstile: widget script + its challenge iframe + verification.
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${isProd ? "" : " 'unsafe-eval'"}`,
  `style-src 'self' 'unsafe-inline'`,
  `frame-src 'self' https://challenges.cloudflare.com`,
  `connect-src 'self' https://challenges.cloudflare.com${isProd ? "" : " ws: http://localhost:*"}`,
  `manifest-src 'self'`,
  `media-src 'self'`,
  ...(isProd ? [`upgrade-insecure-requests`] : []),
]
  .join("; ")
  .concat(";");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // Only meaningful over HTTPS; harmless (ignored) on http in local dev.
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // No remote image sources are used; all project visuals are local assets.
  // Leaving `remotePatterns` empty forbids arbitrary remote image optimization.
  images: {
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
