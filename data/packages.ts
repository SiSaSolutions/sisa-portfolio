import type { Package } from "@/types";

/**
 * Pricing packages.
 *
 * ⚠️ PLACEHOLDER PRICING — the `priceLabel` amounts below are example anchors,
 * not your real rates. Set your actual "starting at" numbers before going live.
 * The "from" framing keeps you flexible: it anchors a client's expectations
 * while leaving room to quote each project individually.
 *
 * Tip: only three tiers, and keep the middle one `featured` — it becomes the
 * default anchor most clients compare against.
 */
export const packages: Package[] = [
  {
    name: "Landing Page",
    priceLabel: "from $900", // PLACEHOLDER — set your real price
    cadence: "one-time",
    tagline: "A focused one-page site to launch quickly and look credible.",
    features: [
      "Custom one-page design",
      "Mobile-responsive build",
      "Contact form that reaches your inbox",
      "Basic SEO & analytics setup",
      "Launch & deployment",
    ],
    ctaLabel: "Start a project",
  },
  {
    name: "Full Website",
    priceLabel: "from $2,500", // PLACEHOLDER — set your real price
    cadence: "one-time",
    tagline: "A complete multi-page site for an established business.",
    features: [
      "Everything in Landing Page",
      "Up to ~6 tailored pages",
      "Custom design system",
      "Content structure & copy guidance",
      "Performance & accessibility pass",
      "Integrations (booking, email, CRM)",
    ],
    featured: true,
    ctaLabel: "Start a project",
  },
  {
    name: "Site + Care",
    priceLabel: "from $75", // PLACEHOLDER — set your real price
    cadence: "/mo",
    tagline: "Optional ongoing hosting, updates, and support after launch.",
    features: [
      "Hosting & domain management",
      "Content updates when you need them",
      "Monitoring, backups & uptime checks",
      "Small enhancements each month",
      "Priority email support",
    ],
    footnote:
      "Completely optional — skip the retainer and pay as you go. Any future fixes or enhancements are billed at a flat $75/hour.",
    ctaLabel: "Ask about care plans",
  },
];
