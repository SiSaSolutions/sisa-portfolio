import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { engineeringAreas } from "@/data/engineering";

export function Engineering() {
  return (
    <section
      id="engineering"
      className="scroll-mt-24 border-y border-line bg-surface/30 py-24 md:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal className="flex flex-col gap-4">
                <span className="eyebrow">Engineering</span>
                <h2 className="display-2 text-ink">More than a pretty site.</h2>
                <p className="text-lg leading-relaxed text-muted text-pretty">
                  SiSa is run by a senior software engineer, so the work is built
                  on the same foundations as production software — not just a
                  polished surface.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-line border-t border-line">
              {engineeringAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <Reveal as="li" key={area.title} delay={index * 0.04}>
                    <div className="flex flex-col gap-4 py-7 sm:flex-row sm:gap-8">
                      <div className="flex items-center gap-3 sm:w-64 sm:shrink-0">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-line bg-base text-accent">
                          <Icon size={18} strokeWidth={1.75} />
                        </span>
                        <h3 className="text-base font-semibold text-ink">
                          {area.title}
                        </h3>
                      </div>
                      <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:pt-1.5">
                        {area.items.map((item) => (
                          <li
                            key={item}
                            className="text-sm text-muted before:mr-2 before:text-accent before:content-['—']"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
