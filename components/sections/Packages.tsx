import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HoverLift } from "@/components/motion/HoverLift";
import { packages } from "@/data/packages";
import { cn } from "@/lib/cn";

export function Packages() {
  return (
    <section id="pricing" className="py-28 md:py-40">
      <Container>
        <SectionHeading
          eyebrow="Packages"
          title="Straightforward pricing to start from."
          description="Clear starting points, not one-size-fits-all templates. Every project is quoted individually — these are the tiers most businesses begin with."
        />

        <RevealGroup stagger={0.09} className="mt-16 grid grid-cols-1 items-stretch gap-6 md:mt-20 lg:grid-cols-3">
          {packages.map((pkg) => (
            <RevealItem key={pkg.name} className="h-full">
              <HoverLift className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-[var(--radius-lg)] border p-8 transition-shadow duration-300 ease-[var(--ease-out-soft)]",
                    pkg.featured
                      ? "border-accent/40 bg-elevated shadow-accent ring-1 ring-accent/25 hover:shadow-[0_1px_2px_rgba(20,29,43,0.05),0_26px_56px_-24px_rgba(168,93,51,0.6)]"
                      : "border-line bg-surface shadow-card hover:border-line-strong hover:shadow-card-hover",
                  )}
                >
                  {pkg.featured ? (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-accent/30 bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-ink shadow-sm">
                      Most popular
                    </span>
                  ) : null}

                  <h3 className="text-lg font-semibold text-ink">{pkg.name}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {pkg.tagline}
                  </p>

                  <p className="mt-7 flex items-baseline gap-1.5">
                    <span className="whitespace-nowrap font-display text-[2.1rem] font-medium leading-none tracking-tight text-ink sm:text-[2.6rem]">
                      {pkg.priceLabel}
                    </span>
                    {pkg.cadence ? (
                      <span className="text-sm text-faint">{pkg.cadence}</span>
                    ) : null}
                  </p>

                  <div className="mt-7 hairline" aria-hidden />

                  <ul className="mt-7 flex flex-1 flex-col gap-3.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                      >
                        <Check
                          size={15}
                          strokeWidth={2.25}
                          aria-hidden
                          className={cn(
                            "mt-0.5 shrink-0",
                            pkg.featured ? "text-accent-text" : "text-bronze",
                          )}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {pkg.footnote ? (
                    <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-faint">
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
              </HoverLift>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col gap-8 rounded-[var(--radius-lg)] border border-line bg-surface p-8 shadow-card md:mt-16 md:flex-row md:items-center md:justify-between md:gap-12 md:p-10">
            <div className="max-w-xl">
              <span className="flex items-center gap-3">
                <span aria-hidden className="h-px w-6 bg-accent-text/60" />
                <span className="eyebrow">Custom projects</span>
              </span>
              <h3 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink">
                Have something more ambitious in mind?
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
                For custom workflows, portals, integrations, internal tools, or
                more tailored product work, every project is scoped around your
                goals, users, and requirements.
              </p>
            </div>
            <Button href="#contact" variant="secondary" className="shrink-0">
              Start a conversation
              <ArrowRight
                size={16}
                className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover/btn:translate-x-0.5"
              />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
