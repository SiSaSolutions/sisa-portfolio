import type { Testimonial } from "@/types";

/**
 * Client testimonials — real, approved quotes only.
 *
 * Ashley's quote is an excerpt of her "Share Your Experience" response in
 * Tally, where she approved public use of her name, business name and
 * testimonial, and showcasing the completed project. Keep her words exactly
 * as written. Do not add her email address or any other contact detail here.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "He listens deeply, understands your vision, and translates it into something even better than you imagined.",
    name: "Ashley",
    business: "Fork & Flower",
    projectSlug: "fork-and-flower-designs",
  },
];

export function getTestimonialFor(slug: string): Testimonial | undefined {
  return testimonials.find((t) => t.projectSlug === slug);
}
