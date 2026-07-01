import type { LucideIcon } from "lucide-react";

/** A curated case study shown in Selected Work. */
export interface Project {
  /** Stable slug used for the (future) case-study route: /work/[slug] */
  slug: string;
  name: string;
  /** Industry or client type, e.g. "Floral design studio". */
  industry: string;
  /** One-line, outcome-focused summary. */
  summary: string;
  /** Longer paragraph for the case-study detail view. */
  overview: string;
  /** Key services delivered on the project. */
  services: string[];
  /** Concrete technologies used. */
  stack: string[];
  /** Current delivery status. */
  status: "Live" | "In progress" | "Beta";
  year: string;
  /** Live/production URL, when publicly available. */
  liveUrl?: string;
  /** Local placeholder/screenshot asset. Swap the file, keep the layout. */
  image: {
    src: string;
    alt: string;
    /** Intrinsic dimensions of the placeholder asset. */
    width: number;
    height: number;
  };
  /** Whether a full case-study page exists yet. */
  caseStudyReady: boolean;
  /** Accent treatment hint for the card visual. */
  accent: "amber" | "sage" | "slate";
}

/** A primary service offering. */
export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Short, concrete deliverables. */
  points: string[];
}

/** A grouped set of engineering capabilities. */
export interface EngineeringArea {
  title: string;
  icon: LucideIcon;
  items: string[];
}

/** A single step in the client process. */
export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

/** Options used by selects in the contact form. */
export interface SelectOption {
  value: string;
  label: string;
}
