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
      "A warm, editorial website that gives a boutique design studio a credible, bookable online presence.",
    overview:
      "Fork & Flower Designs needed a website that matched the craft of their in-person work: considered, tactile, and unmistakably their own. The build focuses on clear storytelling, fast load times, and an inquiry path that makes it simple for prospective clients to reach out.",
    services: [
      "Custom website design",
      "Responsive front-end build",
      "Content structure & inquiry flow",
      "Deployment & launch",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Live",
    year: "2025",
    liveUrl: "https://forkandflowerdesigns.com",
    image: {
      src: "/images/fork-and-flower.svg",
      alt: "Placeholder preview of the Fork & Flower Designs website",
      width: 1600,
      height: 1000,
    },
    caseStudyReady: false,
    accent: "sage",
  },
  {
    slug: "clark-spine",
    name: "Clark Spine",
    industry: "Chiropractic clinic",
    summary:
      "A clean, trustworthy website for a chiropractic practice, built to make services clear and appointments easy to request.",
    overview:
      "Clark Spine is an in-progress build for a chiropractic clinic. The goal is a calm, professional site that communicates services plainly, reads well on mobile, and gives patients a straightforward way to get in touch — with room to grow into scheduling and richer content.",
    services: [
      "Website design & build",
      "Service and information architecture",
      "Mobile-first responsive layout",
      "Accessibility-minded implementation",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "GitHub Pages"],
    status: "Beta",
    year: "2025",
    liveUrl: "https://eduarduino.github.io/clark-spine/",
    image: {
      src: "/images/clark-spine.svg",
      alt: "Placeholder preview of the Clark Spine website (beta)",
      width: 1600,
      height: 1000,
    },
    caseStudyReady: false,
    accent: "slate",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
