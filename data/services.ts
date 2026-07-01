import {
  AppWindow,
  Gauge,
  LayoutPanelTop,
  MonitorSmartphone,
  RefreshCw,
  Workflow,
} from "lucide-react";
import type { Service } from "@/types";

/** Primary offerings — outcome-focused full-stack capabilities. */
export const services: Service[] = [
  {
    title: "Full-Stack Web Applications",
    description:
      "Interactive web apps and internal tools that replace manual work and support real workflows.",
    icon: AppWindow,
    points: ["Custom workflows", "Dashboards & forms", "End-to-end ownership"],
  },
  {
    title: "Modern Websites & Digital Experiences",
    description:
      "Client-facing sites designed and built to feel polished, credible, and easy to use.",
    icon: LayoutPanelTop,
    points: ["Custom design", "Responsive build", "Clear content structure"],
  },
  {
    title: "Frontend Systems & Responsive UX",
    description:
      "Interfaces that work well across devices, with thoughtful layout, components, and interaction.",
    icon: MonitorSmartphone,
    points: [
      "Component systems",
      "Responsive layouts",
      "Accessible patterns",
    ],
  },
  {
    title: "Forms, APIs & Third-Party Integrations",
    description:
      "Connections between your product, users, and the tools you already rely on.",
    icon: Workflow,
    points: ["Contact & inquiry flows", "APIs", "CRM, email & analytics"],
  },
  {
    title: "Performance, Accessibility & Deployment",
    description:
      "Fast, accessible experiences deployed with production-ready habits.",
    icon: Gauge,
    points: ["Core Web Vitals", "WCAG-minded fixes", "Reliable launches"],
  },
  {
    title: "Product Improvements & Ongoing Iteration",
    description:
      "Thoughtful updates after launch — fixes, enhancements, and refinements as needs evolve.",
    icon: RefreshCw,
    points: ["Content updates", "Small enhancements", "Continued support"],
  },
];

/** Secondary, future-ready service line. Intentionally de-emphasized. */
export const techServices = {
  title: "Technology Services",
  description:
    "Beyond the web, SiSa also offers hands-on hardware and personal tech support for local clients.",
  items: [
    "Custom PC builds",
    "Hardware upgrades",
    "Troubleshooting",
    "Computer repairs",
    "Performance optimization",
    "One-on-one tech guidance",
  ],
} as const;
