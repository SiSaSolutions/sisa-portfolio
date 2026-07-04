import type { Package } from "@/types";

/**
 * Pricing packages.
 *
 * "from" pricing keeps the offer flexible: it anchors a client's expectations
 * while leaving room to quote each project individually. Custom work
 * (integrations, portals, product builds) is deliberately not itemized here —
 * it's routed through the Custom Projects callout in the Packages section.
 *
 * Tip: only three tiers, and keep the middle one `featured` — it becomes the
 * default anchor most clients compare against.
 */
export const packages: Package[] = [
  {
    name: "Landing Page",
    priceLabel: "from $600",
    cadence: "one-time",
    tagline:
      "A focused one-page site built to help your business launch clearly and look credible.",
    features: [
      "Custom one-page design",
      "Mobile-responsive build",
      "Up to 5–6 content sections",
      "Contact form that reaches your inbox",
      "Foundational SEO and analytics setup",
      "Launch and deployment",
    ],
    footnote:
      "Best for new businesses, campaigns, and focused service offerings.",
    ctaLabel: "Start a project",
  },
  {
    name: "Business Website",
    priceLabel: "from $1,500",
    cadence: "one-time",
    tagline:
      "A tailored multi-page website for businesses ready for a stronger online presence.",
    features: [
      "Everything in Landing Page",
      "Up to 5 tailored pages",
      "Custom design system",
      "Clear content structure",
      "Standard contact and lead-capture setup",
      "Performance and accessibility pass",
      "Launch, deployment, and handoff",
    ],
    footnote:
      "Best for established businesses that need more than a single-page presence.",
    featured: true,
    ctaLabel: "Start a project",
  },
  {
    name: "Site Care",
    priceLabel: "from $75",
    cadence: "/month",
    tagline:
      "Optional ongoing support for updates, maintenance, and peace of mind after launch.",
    features: [
      "Hosting and domain oversight",
      "Monitoring and uptime checks",
      "Maintenance and dependency review",
      "Minor content updates",
      "Priority email support",
      "Monthly support window",
    ],
    footnote:
      "New pages, features, and larger changes are scoped separately.",
    ctaLabel: "Ask about Site Care",
  },
];
