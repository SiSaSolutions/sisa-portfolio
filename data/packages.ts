import type { Package } from "@/types";

/**
 * The two website offers. "from" pricing anchors expectations while each
 * project is still quoted individually. What every site includes, ownership,
 * Site Care and custom work live in data/services.ts, so features here are
 * only what differs between the two.
 */
export const packages: Package[] = [
  {
    name: "One-Page Website",
    interest: "landing-page",
    priceLabel: "from $600",
    cadence: "one-time",
    tagline:
      "For businesses that need a focused, professional presence on one well-organized page.",
    features: [
      "One custom-designed page",
      "Up to six content sections",
      "Straightforward to expand into more pages later",
    ],
    footnote: "Best for new businesses, campaigns and focused services.",
    ctaLabel: "Start a project",
  },
  {
    name: "Business Website",
    interest: "business-website",
    priceLabel: "from $1,500",
    cadence: "one-time",
    tagline:
      "For businesses that need a more complete website, with room to explain what they offer.",
    features: [
      "Typically five to eight pages, depending on scope",
      "Custom design and navigation",
      "Organized services, galleries and business information",
      "Inquiry form tailored to the details you need",
      "Performance and accessibility checks",
    ],
    footnote:
      "Need more pages, multiple languages, or something custom like a web application? We’ll talk through what you need and agree on pricing before work begins.",
    footnoteLink: { label: "Start a conversation", interest: "custom-project" },
    featured: true,
    ctaLabel: "Start a project",
  },
];
