/**
 * About section: who does the work and what working together is like.
 *
 * Deliberately photo-free. The section is typographic and complete without a
 * portrait, so there is no image slot to fill.
 */
export const about = {
  eyebrow: "About",
  headline: "The person you talk to is the person who builds it.",
  intro:
    "I’m Eddie, a senior software engineer with more than 11 years of professional experience. SiSa is my independent practice. I listen to what you need, shape the design, write the code and launch the site myself.",
  howIWork: [
    {
      title: "You work with me directly",
      body: "There are no account managers or handoffs. The questions you answer in our first conversation shape every decision that follows.",
    },
    {
      title: "You see it take shape",
      body: "I build in focused stages and share progress at meaningful points, so you react to real pages, not descriptions of them.",
    },
    {
      title: "Launch is careful, and I stay reachable",
      body: "We launch once everything is confirmed working, and I remain available for follow-up fixes and future improvements.",
    },
  ],
  example: {
    label: "For example",
    body: "Fork & Flower’s launch came with a written guide to how her domain, hosting and inquiry emails fit together, so Ashley has a reference for what runs her site and where each piece lives.",
  },
  credentials: [
    "11+ years of professional software engineering",
    "B.S. Information Technology, NJIT",
    "HackerRank certified in Angular",
  ],
} as const;
