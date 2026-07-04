/**
 * About section content — narrative, credentials, engineering depth, and principles.
 *
 * Headshot: drop your photo at public/images/eddie-headshot.jpg (recommended
 * 800×1000, 4:5 portrait). Update `headshot.src` here if you use a different
 * filename or format. Set `headshot.alt` when the real photo is in place.
 */
export const about = {
  eyebrow: "The builder behind SiSa",
  headline: "I build the product behind the idea.",
  intro:
    "I'm Eddie — a Senior Software Engineer and full-stack developer with over 11 years of professional development experience. I build thoughtful, production-minded web products that pair clean user experiences with practical engineering.",
  narrative: [
    "I work across the full arc of a build — product planning, UX, frontend systems, backend logic, APIs, data, integrations, and deployment. Next.js and React are tools I reach for often, but they're not the boundary of the work.",
    "Client work here is deliberately focused: one build at a time, direct communication, clear expectations, and one person accountable from early decisions through launch.",
  ],
  credentials: [
    "11+ years building software at enterprise scale",
    "B.S. Information Technology — NJIT",
    "HackerRank Certified in Angular",
  ],
  depth: {
    label: "Built across the stack",
    groups: [
      {
        title: "Product Interfaces",
        description:
          "Responsive, accessible interfaces built on strong interaction and component-system foundations.",
        stack:
          "React · Next.js · Angular · TypeScript · Responsive UX · Accessibility",
      },
      {
        title: "Application Systems",
        description:
          "Backend logic, APIs, forms, integrations, and authentication-ready architecture behind the product.",
        stack:
          "Python · Node.js · APIs · Forms & business logic · Auth-ready architecture · Integrations",
      },
      {
        title: "Data, Delivery & Quality",
        description:
          "Structured data, deployment, and security-minded delivery — with performance and maintainability built in.",
        stack:
          "MySQL · PostgreSQL · Spark & Polars · GitHub & CI/CD · Vercel · Security-minded delivery",
      },
    ],
  },
  principles:
    "Clear communication, product-minded decisions, and ownership from the first conversation through production.",
  headshot: {
    src: "/images/eddie-headshot.jpg",
    alt: "Portrait of Eddie, Senior Software Engineer",
    width: 800,
    height: 1000,
  },
} as const;
