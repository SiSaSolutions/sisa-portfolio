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

/** A pricing package / engagement tier shown in the Packages section. */
export interface Package {
  name: string;
  /** Anchor price label, e.g. "from $900". PLACEHOLDER — set real pricing. */
  priceLabel: string;
  /** Optional cadence suffix, e.g. "/mo" or "one-time". */
  cadence?: string;
  /** One-line summary of who the tier is for. */
  tagline: string;
  /** Concrete deliverables included. */
  features: string[];
  /** Highlight this tier as the recommended/most-popular option. */
  featured?: boolean;
  /** Call-to-action label. Defaults to "Start a project". */
  ctaLabel?: string;
  /** Optional pricing clarification shown below the feature list. */
  footnote?: string;
}

/** A client testimonial. Only real, attributable quotes should ship live. */
export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. "Owner, Fork & Flower Designs". */
  role: string;
  /** Optional link to the related case study. */
  projectSlug?: string;
}
