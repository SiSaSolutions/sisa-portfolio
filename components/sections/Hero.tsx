import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Mark } from "@/components/brand/Mark";
import { site } from "@/data/site";

const positioning = [
  { label: "Role", value: "Senior Software Engineer" },
  { label: "Practice", value: "Full-stack web products" },
  { label: "Focus", value: "Websites · Web apps · Digital experiences" },
  { label: "Approach", value: "Product-led · End-to-end delivery" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      <Container className="pb-20 md:pb-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">{site.professionalTitle}</span>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="display-1 mt-6 max-w-2xl text-balance text-ink">
                Building thoughtful, high-performing web products and digital
                experiences.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                I combine product thinking, modern full-stack development, and
                production-ready execution to turn ideas into polished web
                experiences.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button href="#contact" size="lg">
                  Start a Project
                  <ArrowRight size={18} />
                </Button>
                <Button href="#work" variant="secondary" size="lg">
                  View Work
                </Button>
                <Button href="#contact" variant="ghost" size="lg">
                  Contact
                  <ArrowUpRight size={16} />
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Editorial capability object — human, not a terminal/dashboard */}
          <div className="lg:col-span-5">
            <Reveal delay={0.2}>
              <div className="rounded-[var(--radius-xl)] border border-line bg-surface p-7 shadow-[0_1px_2px_rgba(26,26,31,0.04),0_12px_32px_-16px_rgba(26,26,31,0.18)] md:p-8">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">The practice</span>
                  <Mark size={22} className="text-accent-text" />
                </div>

                <dl className="mt-6 flex flex-col divide-y divide-line">
                  {positioning.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-6 py-4 first:pt-0 last:pb-0"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wider text-faint">
                        {row.label}
                      </dt>
                      <dd className="text-right text-sm font-medium text-ink">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>

      <div className="container-edge">
        <div className="divider-motif" aria-hidden>
          <Mark size={20} />
        </div>
      </div>
    </section>
  );
}
