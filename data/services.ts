import type { Service } from "@/types";

/** Capabilities section header copy. */
export const capabilitiesHeading = {
  eyebrow: "Capabilities",
  title: "What I can help you build.",
  description:
    "From a new product idea to a better version of what already exists, I build digital experiences that are clear, useful, and ready to grow.",
} as const;

/** Primary offerings — four outcome-focused capability areas. */
export const services: Service[] = [
  {
    title: "Digital Products & Web Applications",
    description:
      "Polished, reliable web applications and internal tools that support real user workflows.",
    points: [
      "Custom workflows",
      "Dashboards",
      "Forms",
      "End-to-end ownership",
    ],
  },
  {
    title: "Websites That Work for the Business",
    description:
      "High-quality marketing sites and digital experiences that feel credible, clear, and easy to use.",
    points: ["Custom design", "Responsive build", "Clear content structure"],
  },
  {
    title: "Integrations, Forms & Product Workflows",
    description:
      "The systems behind a product, connected — so leads, users, data, and teams move through the right workflows.",
    points: ["APIs", "Email", "CRM", "Automations", "Third-party tools"],
  },
  {
    title: "Improvements After Launch",
    description:
      "An existing product made better — stronger UX, performance, accessibility, reliability, and maintainability.",
    points: ["Refinements", "Fixes", "Optimization", "Production readiness"],
  },
];

/** Secondary, future-ready service line. Intentionally de-emphasized. */
export const techServices = {
  title: "Technology support",
  description:
    "Hands-on help with personal devices, upgrades, troubleshooting, and setup for local clients.",
  items: [
    "Custom PC builds",
    "Hardware upgrades",
    "Troubleshooting",
    "Computer repairs",
    "Performance optimization",
    "One-on-one tech guidance",
  ],
} as const;
