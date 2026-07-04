import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Mark } from "@/components/brand/Mark";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/cn";

/**
 * Client testimonials. Renders nothing until at least one real, attributable
 * quote exists in `data/testimonials.ts` — so no placeholder proof ships live.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  const single = testimonials.length === 1;

  return (
    <section
      id="testimonials"
      className="border-y border-line bg-surface py-28 md:py-40"
    >
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say about working together."
        />

        <RevealGroup
          stagger={0.09}
          className={cn(
            "mt-16 grid grid-cols-1 gap-6 md:mt-20",
            single ? "max-w-2xl" : "md:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {testimonials.map((t, index) => (
            <RevealItem key={`${t.name}-${index}`} className="h-full">
              <figure className="flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-base p-8 shadow-card transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover">
                <Mark size={22} className="text-accent-text" />
                <blockquote className="mt-5 flex-1 font-display text-lg font-medium leading-relaxed text-ink text-pretty">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 border-t border-line pt-5">
                  <span className="block text-sm font-semibold text-ink">
                    {t.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-faint">
                    {t.projectSlug ? (
                      <Link
                        href={`/work/${t.projectSlug}`}
                        className="link-underline transition-colors hover:text-accent-text"
                      >
                        {t.role}
                      </Link>
                    ) : (
                      t.role
                    )}
                  </span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
