import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { capabilitiesHeading, services } from "@/data/services";

export function Capabilities() {
  return (
    <section id="services" className="py-28 md:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: section header */}
          <div className="lg:col-span-4">
            <Reveal className="flex flex-col gap-5 lg:sticky lg:top-28">
              <span className="flex items-center gap-3">
                <span aria-hidden className="h-px w-6 bg-accent-text/60" />
                <span className="eyebrow">{capabilitiesHeading.eyebrow}</span>
              </span>
              <h2 className="display-2 text-balance text-ink">
                {capabilitiesHeading.title}
              </h2>
              <p className="text-lg leading-relaxed text-muted text-pretty">
                {capabilitiesHeading.description}
              </p>
            </Reveal>
          </div>

          {/* Right: numbered capability list */}
          <div className="lg:col-span-8">
            <RevealGroup as="ol" stagger={0.07} className="divide-y divide-line border-t border-line">
              {services.map((service, index) => {
                const number = String(index + 1).padStart(2, "0");

                return (
                  <RevealItem as="li" key={service.title}>
                    <article className="group relative py-9 transition-colors duration-300 sm:py-11">
                      {/* Full-row hover wash, bleeding slightly past the row */}
                      <div
                        aria-hidden
                        className="absolute -inset-x-4 inset-y-0 rounded-[var(--radius-md)] bg-surface opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:-inset-x-6"
                      />
                      <div className="relative flex items-baseline gap-5 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-1.5 sm:gap-7">
                        <span
                          aria-hidden
                          className="font-display text-2xl font-medium tabular-nums text-bronze/70 transition-colors duration-300 group-hover:text-accent-text sm:text-3xl"
                        >
                          {number}
                        </span>
                        <div className="flex flex-col gap-3">
                          <h3 className="font-display text-2xl font-medium leading-snug text-ink md:text-[1.7rem]">
                            {service.title}
                          </h3>
                          <p className="max-w-xl text-base leading-relaxed text-muted text-pretty">
                            {service.description}
                          </p>
                          <p className="text-xs leading-relaxed tracking-wide text-faint">
                            {service.points.join("  ·  ")}
                          </p>
                        </div>
                      </div>
                    </article>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}
