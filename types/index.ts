/** A local screenshot of client work. */
export interface ProjectImage {
  src: string;
  alt: string;
  /** Intrinsic pixel dimensions of the file in /public. */
  width: number;
  height: number;
  /**
   * A separately composed crop shown below 768px, where the desktop
   * composition would be too small to read. Same subject, same alt text.
   */
  small?: { src: string; width: number; height: number };
}

/** A screenshot with a caption saying what it demonstrates. */
export interface ProjectFigure {
  image: ProjectImage;
  caption: string;
  /**
   * "wide" fills the column under the decision text; "detail" is a small,
   * complete group of controls set beside the text.
   */
  layout?: "wide" | "detail";
}

/** A design or engineering decision, tied to what a customer needs to do. */
export interface ProjectDecision {
  title: string;
  /** What was built. */
  decision: string;
  /** Why it matters to the client's own customers. */
  customerNeed: string;
  /** Optional view of the decision in the client's interface. */
  figure?: ProjectFigure;
}

/** A capability confirmed directly, with where it was confirmed. */
export interface VerifiedItem {
  text: string;
  /** "Live site" — checked on the public site. "Code" — confirmed in the build. */
  source: "Live site" | "Code" | "Preview build";
}

/** A client project shown in Work and on /work/[slug]. */
export interface Project {
  /** Stable slug used for the case-study route: /work/[slug] */
  slug: string;
  name: string;
  /** Client type in plain words, e.g. "Event styling studio". */
  industry: string;
  status: "Live" | "In development";
  /** One-sentence summary used in metadata and lists. */
  summary: string;
  /** What the project set out to do, in the client's terms. */
  goal: string;
  /** Public production URL. Only set when sharing it is approved. */
  liveUrl?: string;
  images: {
    /** Lead view: opens the case study (and the homepage, for the featured project). */
    hero: ProjectImage;
    /**
     * The featured project's single landscape in the homepage Work section,
     * when it should differ from the hero shown just above it.
     */
    feature?: ProjectFigure;
  };
  decisions: ProjectDecision[];
  verified: VerifiedItem[];
  /** What was delivered, in client language. */
  services: string[];
  stack: string[];
}

/** A pricing package / engagement tier shown in the Services section. */
export interface Package {
  name: string;
  /** Contact-form interest value this package preselects (INTEREST_OPTIONS). */
  interest: string;
  /** Anchor price label, e.g. "from $600". */
  priceLabel: string;
  /** Optional cadence suffix, e.g. "/mo" or "one-time". */
  cadence?: string;
  /** One-line summary of who the tier is for. */
  tagline: string;
  /** Concrete deliverables included. */
  features: string[];
  /** Gives this offer the primary call-to-action button. */
  featured?: boolean;
  /** Call-to-action label. Defaults to "Start a project". */
  ctaLabel?: string;
  /** Optional pricing clarification shown below the feature list. */
  footnote?: string;
  /** Optional inline link after the footnote, preselecting a contact interest. */
  footnoteLink?: { label: string; interest: string };
}

/** A client testimonial. Only real, attributable, approved quotes ship. */
export interface Testimonial {
  /** The client's words, verbatim. */
  quote: string;
  name: string;
  business: string;
  /** Related case study. */
  projectSlug?: string;
}

/** Options used by selects in the contact form. */
export interface SelectOption {
  value: string;
  label: string;
}
