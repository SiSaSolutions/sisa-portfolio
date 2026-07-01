import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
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
      className="border-y border-line bg-surface py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say about working together."
        />

        <div
          className={cn(
            "mt-16 grid grid-cols-1 gap-5",
            single ? "max-w-2xl" : "md:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {testimonials.map((t, index) => (
            <Reveal key={`${t.name}-${index}`} delay={index * 0.06} as="div">
              <figure className="flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-base p-7 transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_1px_2px_rgba(26,26,31,0.04),0_18px_40px_-24px_rgba(26,26,31,0.25)]">
                <Mark size={22} className="text-accent-text" />
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink text-pretty">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <span className="block text-sm font-semibold text-ink">
                    {t.name}
                  </span>
                  <span className="block text-sm text-faint">
                    {t.projectSlug ? (
                      <Link
                        href={`/work/${t.projectSlug}`}
                        className="transition-colors hover:text-accent-text"
                      >
                        {t.role}
                      </Link>
                    ) : (
                      t.role
                    )}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
