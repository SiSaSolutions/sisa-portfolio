import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InterestLink } from "@/components/ui/InterestLink";
import { packages } from "@/data/packages";
import {
  assurances,
  faqs,
  servicesHeading,
  siteCare,
} from "@/data/services";
import { cn } from "@/lib/cn";

/**
 * Ivory Services & pricing. Two website offers sit in one quiet comparison
 * with hairline rules, with Site Care as an optional add-on row beneath them.
 * Three ruled columns then cover what every site includes, ownership and what
 * happens after launch, followed by a short FAQ in About's 5/7 split.
 */
export function Packages() {
  return (
    <section
      id="services"
      data-surface="light"
      aria-labelledby="services-title"
      className="border-t border-line py-24 md:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-10">
          <SectionHeading
            id="services-title"
            eyebrow={servicesHeading.eyebrow}
            title={servicesHeading.title}
            className="lg:col-span-5"
          />
          <p className="lead lg:col-span-7 lg:self-end">
            {servicesHeading.description}
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 border-t border-line md:mt-20 md:grid-cols-2 md:border-b">
          {packages.map((pkg, i) => (
            <li
              key={pkg.name}
              className={cn(
                "flex flex-col border-b border-line py-10 md:border-b-0 md:py-12",
                i === 0 ? "md:pr-8 lg:pr-12" : "md:border-l md:pl-8 lg:pl-12",
              )}
            >
              <h3 className="text-lg font-semibold text-ink">{pkg.name}</h3>
              <p className="body-copy mt-3">{pkg.tagline}</p>

              <p className="mt-8 flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-[2.5rem] leading-none tracking-tight text-ink">
                  {pkg.priceLabel}
                </span>
                {pkg.cadence ? (
                  <span className="text-sm text-muted">{pkg.cadence}</span>
                ) : null}
              </p>

              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[0.9375rem] leading-6 text-muted"
                  >
                    <Check
                      size={16}
                      strokeWidth={2}
                      aria-hidden
                      className="mt-1 shrink-0 text-link"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              {pkg.footnote ? (
                <p className="mt-8 text-sm leading-6 text-muted">
                  {pkg.footnote}
                  {pkg.footnoteLink ? (
                    <>
                      {" "}
                      <InterestLink
                        href="/#contact"
                        interest={pkg.footnoteLink.interest}
                        variant="quiet"
                        className="min-h-0 text-[length:inherit]"
                      >
                        {pkg.footnoteLink.label}
                        <ArrowRight size={14} aria-hidden />
                      </InterestLink>
                    </>
                  ) : null}
                </p>
              ) : null}

              <InterestLink
                href="/#contact"
                interest={pkg.interest}
                variant={pkg.featured ? "primary" : "secondary"}
                className="mt-8 self-start"
              >
                {pkg.ctaLabel ?? "Start a project"}
                <span className="sr-only">: {pkg.name}</span>
                <ArrowRight size={16} aria-hidden />
              </InterestLink>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 gap-y-6 border-b border-line py-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">{siteCare.label}</p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold text-ink">{siteCare.name}</h3>
              <p className="flex items-baseline gap-x-1.5">
                <span className="font-display text-[1.75rem] leading-none tracking-tight text-ink">
                  {siteCare.priceLabel}
                </span>
                <span className="text-sm text-muted">{siteCare.cadence}</span>
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="body-copy">{siteCare.body}</p>
            <InterestLink
              href="/#contact"
              interest={siteCare.interest}
              variant="secondary"
              className="mt-6"
            >
              {siteCare.ctaLabel}
              <ArrowRight size={16} aria-hidden />
            </InterestLink>
          </div>
        </div>

        <div className="mt-20 md:mt-24">
          <h3 className="display-3 text-ink">{assurances.title}</h3>

          <ul className="mt-10 grid grid-cols-1 border-t border-line lg:grid-cols-3 lg:border-b">
            {[assurances.included, assurances.ownership, assurances.afterLaunch].map(
              (item, i) => (
              <li
                key={item.title}
                className={cn(
                  "border-b border-line py-8 lg:border-b-0 lg:py-10",
                  i === 0 ? "lg:pr-8" : "lg:border-l lg:px-8",
                )}
              >
                <h4 className="text-base font-semibold leading-7 text-ink">
                  {item.title}
                </h4>
                <p className="body-copy mt-3">{item.body}</p>
              </li>
              ),
            )}
          </ul>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-y-10 md:mt-24 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <h3 className="display-3 text-ink">{faqs.title}</h3>
            <p className="body-copy mt-4 max-w-sm">{faqs.description}</p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-line border-y border-line">
              {faqs.items.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-base leading-7 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span
                      aria-hidden
                      className="relative size-3.5 shrink-0 text-link before:absolute before:inset-x-0 before:top-1/2 before:h-px before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:-translate-x-1/2 after:bg-current after:transition-transform group-open:after:scale-y-0"
                    />
                  </summary>
                  <p className="body-copy pb-6 pr-10">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
