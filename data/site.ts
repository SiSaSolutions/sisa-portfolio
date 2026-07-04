/** Centralized site-wide configuration, navigation, and contact details. */

export const site = {
  name: "SiSa",
  ownerName: "Eddie",
  professionalTitle: "Senior Software Engineer · Full-Stack Developer",
  /** Used in the <title> template and metadata. */
  legalName: "SiSa Solutions",
  tagline: "Full-stack web products and digital experiences.",
  description:
    "SiSa is an independent practice led by Eddie, a Senior Software Engineer who builds full-stack websites, web applications, and polished digital experiences — from planning through launch and ongoing improvement.",
  /** Canonical production URL. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Public contact address used for direct email links. */
  email: "hello@sisasolutions.com",
  locale: "en_US",
} as const;

export const nav: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const socials: ReadonlyArray<{ label: string; href: string }> = [
  { label: "GitHub", href: "https://github.com/SiSaSolutions" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Email", href: `mailto:${site.email}` },
];
