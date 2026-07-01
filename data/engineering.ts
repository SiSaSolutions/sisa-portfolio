import { CloudCog, Code2, Gauge, Plug, ShieldCheck } from "lucide-react";
import type { EngineeringArea } from "@/types";

/** Engineering depth, grouped so it reads clearly for non-technical visitors. */
export const engineeringAreas: EngineeringArea[] = [
  {
    title: "Front-End Engineering",
    icon: Code2,
    items: [
      "React & Next.js",
      "TypeScript",
      "Responsive design systems",
      "Component architecture",
    ],
  },
  {
    title: "Integrations & APIs",
    icon: Plug,
    items: [
      "Third-party integrations",
      "Forms & email notifications",
      "Analytics & CRM",
      "Workflow automation",
    ],
  },
  {
    title: "Cloud & Delivery",
    icon: CloudCog,
    items: [
      "Cloud deployment",
      "Production workflows",
      "GitHub & version control",
      "CI/CD fundamentals",
    ],
  },
  {
    title: "Performance & Accessibility",
    icon: Gauge,
    items: [
      "Core Web Vitals",
      "Accessible interactions",
      "Responsive layouts",
      "Progressive enhancement",
    ],
  },
  {
    title: "Security-Minded Practices",
    icon: ShieldCheck,
    items: [
      "Secure forms & validation",
      "Spam & bot protection",
      "Rate limiting",
      "Production monitoring",
    ],
  },
];
