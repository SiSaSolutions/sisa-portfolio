import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { packages } from "@/data/packages";
import { cn } from "@/lib/cn";

export function Packages() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Packages"
          title="Straightforward pricing to start from."
          description="Clear starting points, not one-size-fits-all templates. Every project is quoted individually — these are the tiers most businesses begin with."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.name} delay={index * 0.06} as="div">
              <div
                className={cn(
                  "flex h-full flex-col rounded-[var(--radius-lg)] border bg-surface p-7 transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1",
                  pkg.featured
                    ? "border-accent/40 ring-1 ring-accent/30 shadow-[0_1px_2px_rgba(26,26,31,0.04),0_18px_40px_-24px_rgba(59,71,196,0.35)]"
                    : "border-line hover:border-line-strong hover:shadow-[0_1px_2px_rgba(26,26,31,0.04),0_18px_40px_-24px_rgba(26,26,31,0.25)]",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink">{pkg.name}</h3>
                  {pkg.featured ? <Badge tone="accent">Most popular</Badge> : null}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pkg.tagline}
                </p>

                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-medium text-ink">
                    {pkg.priceLabel}
                  </span>
                  {pkg.cadence ? (
                    <span className="text-sm text-faint">{pkg.cadence}</span>
                  ) : null}
                </p>

                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
                      <Check
                        size={16}
                        strokeWidth={2.25}
                        aria-hidden
                        className="mt-0.5 shrink-0 text-accent-text"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                {pkg.footnote ? (
                  <p className="mt-5 border-t border-line pt-5 text-xs leading-relaxed text-faint">
                    {pkg.footnote}
                  </p>
                ) : null}

                <Button
                  href="#contact"
                  variant={pkg.featured ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  {pkg.ctaLabel ?? "Start a project"}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-sm text-faint">
            Not sure which fits? Tell me about your project and I&apos;ll recommend
            the right starting point.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
