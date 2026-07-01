import {
  AppWindow,
  Compass,
  Gauge,
  LayoutPanelTop,
  Paintbrush,
  Server,
  Target,
  Workflow,
} from "lucide-react";
import type { Service } from "@/types";

/** Primary offerings — the core of the business. Web & digital first. */
export const services: Service[] = [
  {
    title: "Custom Website Design & Development",
    description:
      "Websites designed and built from scratch to fit your business — not forced into a template.",
    icon: LayoutPanelTop,
    points: ["Bespoke design", "Hand-built front end", "Responsive by default"],
  },
  {
    title: "Modern Website Redesigns",
    description:
      "Rework an outdated site into something faster, clearer, and easier to maintain.",
    icon: Paintbrush,
    points: ["Structure & content review", "Visual refresh", "Faster load times"],
  },
  {
    title: "Business Landing Pages",
    description:
      "Focused, high-clarity pages that explain an offer and make the next step obvious.",
    icon: Target,
    points: ["Single clear goal", "Concise messaging", "Built to convert"],
  },
  {
    title: "Web Applications & Internal Tools",
    description:
      "Interactive apps and internal tools that replace spreadsheets and manual busywork.",
    icon: AppWindow,
    points: ["Custom workflows", "Dashboards & forms", "Built to scale"],
  },
  {
    title: "Performance, Accessibility & UX",
    description:
      "Measurable improvements to speed, accessibility, and the everyday feel of your site.",
    icon: Gauge,
    points: ["Core Web Vitals", "WCAG-minded fixes", "Cleaner interactions"],
  },
  {
    title: "Hosting, Deployment & Support",
    description:
      "Reliable deployment and ongoing care so your site stays fast, current, and online.",
    icon: Server,
    points: ["Modern hosting", "Safe deploys", "Ongoing maintenance"],
  },
  {
    title: "Integrations & Automation",
    description:
      "Connect forms, email notifications, analytics, CRM, and automation that save you time.",
    icon: Workflow,
    points: ["Forms & notifications", "Analytics & CRM", "Workflow automation"],
  },
  {
    title: "Technical Consulting",
    description:
      "Straight answers on choosing, improving, and managing the digital tools you rely on.",
    icon: Compass,
    points: ["Tooling decisions", "Technical direction", "Plain-language advice"],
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
