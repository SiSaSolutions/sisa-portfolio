import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InterestLink } from "@/components/ui/InterestLink";
import { packages } from "@/data/packages";
import { customWork, servicesHeading } from "@/data/services";
import { cn } from "@/lib/cn";

/** Maps each package to its contact-form interest value. */
const interestFor: Record<string, string> = {
  "Landing Page": "landing-page",
  "Business Website": "business-website",
  "Site Care": "site-care",
};

/**
 * Ivory Services & pricing. Custom websites lead; prices, features and terms
 * come unchanged from data/packages.ts. Tiers sit in one quiet comparison with
 * hairline rules rather than lifted cards.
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
          <p className="lead lg:col-span-6 lg:col-start-7 lg:self-end">
            {servicesHeading.description}
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 border-t border-line md:mt-20 lg:grid-cols-3 lg:border-b">
          {packages.map((pkg, i) => (
            <li
              key={pkg.name}
              className={cn(
                "relative flex flex-col border-b border-line py-10 lg:border-b-0 lg:px-8 lg:py-12",
                i === 0 && "lg:pl-0",
                i === packages.length - 1 && "lg:pr-0",
                i > 0 && "lg:border-l",
              )}
            >
              {pkg.featured ? (
                <span
                  aria-hidden
                  className="absolute inset-x-0 -top-px h-0.5 bg-link lg:left-8 lg:right-8"
                />
              ) : null}
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-semibold text-ink">{pkg.name}</h3>
                {pkg.featured ? (
                  <span className="eyebrow">Recommended</span>
                ) : null}
              </div>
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
                </p>
              ) : null}

              <InterestLink
                href="/#contact"
                interest={interestFor[pkg.name] ?? "not-sure"}
                variant={pkg.featured ? "primary" : "secondary"}
                className="mt-8 self-start"
              >
                {pkg.ctaLabel ?? "Start a project"}
                {pkg.ctaLabel?.includes(pkg.name) ? null : (
                  <span className="sr-only">: {pkg.name}</span>
                )}
                <ArrowRight size={16} aria-hidden />
              </InterestLink>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-10">
          <h3 className="display-3 text-ink lg:col-span-5">{customWork.title}</h3>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="body-copy">{customWork.description}</p>
            <InterestLink
              href="/#contact"
              interest="custom-project"
              variant="quiet"
              className="mt-4"
            >
              {customWork.ctaLabel}
              <ArrowRight size={16} aria-hidden />
            </InterestLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
