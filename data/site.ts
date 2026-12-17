/** Centralized site-wide configuration, navigation, and contact details. */

export const site = {
  name: "SiSa",
  ownerName: "Eddie",
  professionalTitle: "Senior Software Engineer",
  /** Used in the <title> template and metadata. */
  legalName: "SiSa Solutions",
  tagline: "Websites for local businesses and independent professionals",
  description:
    "SiSa is the independent practice of Eddie, a senior software engineer who designs and builds websites for local businesses and independent professionals. You work directly with him from the first conversation through launch.",
  /** Canonical production URL. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Public contact address used for direct email links. */
  email: "hello@sisasolutions.com",
  locale: "en_US",
} as const;

/**
 * Primary navigation. Root-relative hashes so the same links work from the
 * homepage, case studies and the privacy page.
 */
export const nav: ReadonlyArray<{ label: string; href: string; id: string }> = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

/** Verified external profiles only — no placeholder links. */
export const socials: ReadonlyArray<{ label: string; href: string }> = [
  { label: "GitHub", href: "https://github.com/SiSaSolutions" },
];
