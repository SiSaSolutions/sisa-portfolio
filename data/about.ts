/**
 * About section content.
 *
 * Headshot: drop your photo at public/images/eddie-headshot.jpg (recommended
 * 800×1000, 4:5 portrait). Update `headshot.src` here if you use a different
 * filename or format. Set `headshot.alt` when the real photo is in place.
 */
export const about = {
  headline: "Senior engineer building web products end to end.",
  intro:
    "I'm Eddie — a Senior Software Engineer and full-stack developer with a B.S. in Information Technology from NJIT. I build thoughtful, production-minded web products that combine clean user experiences with practical engineering.",
  credentials: [
    {
      label:
        "B.S. Information Technology — New Jersey Institute of Technology",
    },
    { label: "HackerRank Certified in Angular" },
  ],
  headshot: {
    src: "/images/eddie-headshot.jpg",
    alt: "Portrait of Eddie, Senior Software Engineer",
    width: 800,
    height: 1000,
  },
} as const;
