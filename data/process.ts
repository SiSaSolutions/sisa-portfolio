import type { ProcessStep } from "@/types";

/** Four-step client workflow — detailed companion to the hero process card. */
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & goals",
    description:
      "We start with a conversation about your business, your customers, what is not working today, and what a successful outcome needs to accomplish.",
  },
  {
    step: "02",
    title: "Strategy & direction",
    description:
      "Once I understand what you need, I define the structure, priorities, and visual direction, then move into the build.",
  },
  {
    step: "03",
    title: "Build & review",
    description:
      "I build the site in focused stages and share meaningful progress points for feedback as the work comes together.",
  },
  {
    step: "04",
    title: "Launch & support",
    description:
      "We launch carefully, confirm everything works as intended, and I remain available for follow-up support, fixes, and future improvements.",
  },
];
