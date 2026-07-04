import type { Project } from "@/types";

/**
 * Selected work. This is the single source of truth for case studies.
 *
 * To add a project: append an entry here. Cards and the (future) case-study
 * route read from this file, so no layout code needs to change.
 *
 * To replace a placeholder visual: drop a real screenshot into
 * `public/images/` and point `image.src` at it (see README).
 */
export const projects: Project[] = [
  {
    slug: "fork-and-flower-designs",
    name: "Fork & Flower Designs",
    industry: "Floral & event design studio",
    summary:
      "A warm, editorial web experience that gives a boutique floral studio a credible, bookable online presence.",
    overview:
      "The studio needed a site that matched the quality of their in-person work — clear storytelling, a straightforward inquiry path, and a responsive layout that reads well on mobile. Built and deployed end to end with attention to performance and polish.",
    services: [
      "Custom site design & UX",
      "Responsive front-end build",
      "Inquiry flow & contact integration",
      "Launch & deployment",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Live",
    year: "2025",
    liveUrl: "https://forkandflowerdesigns.com",
    image: {
      src: "/images/forkandflower.png",
      alt: "Fork & Flower Designs homepage — floral-forward event styling hero with inquiry and services calls to action",
      width: 1024,
      height: 663,
    },
    caseStudyReady: false,
    accent: "sage",
  },
  {
    slug: "clark-spine",
    name: "Clark Spine",
    industry: "Chiropractic clinic",
    summary:
      "A calm, trustworthy website that makes chiropractic services clear and gives patients a simple way to get in touch.",
    overview:
      "An in-progress build focused on plain-language service pages, mobile-first layout, and accessibility-minded implementation — with room to grow into richer content and scheduling later.",
    services: [
      "Information architecture",
      "Mobile-first responsive layout",
      "Service page design & build",
      "Accessibility-minded implementation",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "GitHub Pages"],
    status: "Beta",
    year: "2025",
    liveUrl: "https://eduarduino.github.io/clark-spine/",
    image: {
      src: "/images/clark-spine.png",
      alt: "Clark Spine and Pain Relief homepage — pain relief hero with appointment booking and practice highlights",
      width: 2648,
      height: 1718,
    },
    caseStudyReady: false,
    accent: "slate",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
