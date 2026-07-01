import type { ProcessStep } from "@/types";

/** A simple, four-step client workflow written for non-technical clients. */
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & goals",
    description:
      "We start with a conversation about your business, your customers, and what a successful site actually needs to do.",
  },
  {
    step: "02",
    title: "Strategy & design direction",
    description:
      "I map the structure and set a clear visual direction, so you can see and shape the look and feel before the build begins.",
  },
  {
    step: "03",
    title: "Build & review",
    description:
      "I build the site in focused stages and share progress you can click through, gathering your feedback along the way.",
  },
  {
    step: "04",
    title: "Launch & support",
    description:
      "We launch carefully, confirm everything works, and I stay available for updates, fixes, and improvements over time.",
  },
];
