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
    "I’m Eddie. I’ve been a software engineer for over 11 years, and I started SiSa to help local businesses get a website they’re happy with, without having to figure out the tech themselves.",
  story:
    "You’re good at what you do, and that’s where your time should go. I’ll take care of the rest. If anything’s confusing along the way, just ask. I’m happy to explain things as many times as it takes.",
  howIWork: [
    {
      title: "You see it as it’s built",
      body: "I share progress at meaningful points, so you react to real pages, not descriptions of them. Feedback is welcome throughout, and refining the design, wording and details is a normal part of the work.",
    },
    {
      title: "Bigger changes are agreed first",
      body: "If the plan grows, such as new pages, new features or reworking something you already approved, we talk through any extra cost or time and you decide before I start.",
    },
    {
      title: "Launch is careful, and I stay reachable",
      body: "We go live only once everything has been checked and is working, and I’m easy to reach after that.",
    },
  ],
  credentials: [
    { label: "Experience", value: "11+ years of professional software engineering" },
    { label: "Education", value: "B.S. Information Technology, NJIT" },
    { label: "Certification", value: "HackerRank certified in Angular" },
  ],
} as const;
