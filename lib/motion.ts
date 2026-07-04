import type { Transition, Variants } from "framer-motion";

/*
 * Shared motion vocabulary. Every animated component pulls its easing,
 * durations, and variants from here so the whole site moves with one voice.
 * The cubic-bezier mirrors --ease-out-soft in globals.css.
 */

export const easeOutSoft = [0.22, 1, 0.36, 1] as const;

export const softTransition: Transition = {
  duration: 0.6,
  ease: easeOutSoft,
};

/** Standard once-only viewport trigger for reveal-on-scroll. */
export const viewportOnce = { once: true, margin: "-80px" } as const;

/** Gentle fade + rise — the default reveal. */
export const fadeRise: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: softTransition },
};

/** Pure opacity fade for elements where movement would distract. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: easeOutSoft } },
};

/** Slight scale-settle for panels and framed artifacts. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: easeOutSoft },
  },
};

/**
 * Parent container that staggers its children. Children should use one of the
 * variants above (they inherit the `hidden` / `visible` labels).
 */
export function staggerContainer(
  stagger = 0.08,
  delayChildren = 0,
): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren },
    },
  };
}
