import { CloudCog, Code2, Database, Server } from "lucide-react";
import type { EngineeringArea } from "@/types";

/** Engineering breadth, grouped by capability area with tools as secondary detail. */
export const engineeringAreas: EngineeringArea[] = [
  {
    title: "Frontend Engineering",
    icon: Code2,
    items: [
      "React & Next.js",
      "Angular",
      "TypeScript & JavaScript",
      "HTML, CSS & Tailwind CSS",
      "Responsive interfaces",
      "Component systems",
      "Accessibility",
      "Interaction design",
    ],
  },
  {
    title: "Backend & Application Development",
    icon: Server,
    items: [
      "Python & Node.js",
      "APIs",
      "Application logic",
      "Forms",
      "Third-party integrations",
      "Deployment workflows",
    ],
  },
  {
    title: "Data & Systems",
    icon: Database,
    items: [
      "MySQL & PostgreSQL",
      "Spark & Polars",
      "Structured data handling",
      "Data workflows",
      "Performance-minded engineering",
    ],
  },
  {
    title: "Engineering Delivery",
    icon: CloudCog,
    items: [
      "GitHub & version control",
      "Vercel & cloud deployment",
      "Production readiness",
      "Maintainability",
      "Security-minded implementation",
    ],
  },
];
