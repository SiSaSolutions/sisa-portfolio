import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { CursorGlow } from "@/components/motion/CursorGlow";
import { Mark } from "@/components/brand/Mark";

const buildSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Align on your business, users, goals, and what success needs to look like.",
  },
  {
    number: "02",
    title: "Design & build",
    description:
      "Shape the direction, build in focused stages, and review progress together.",
  },
  {
    number: "03",
    title: "Launch & support",
    description:
      "Launch carefully, confirm everything works, and stay available after go-live.",
  },
];

const trustSignals = [
  "Senior Software Engineer",
  "Full-stack product delivery",
  "Angular Certified",
];

export function Hero() {
  return (
    <section
      id="top"
      className="section-dark grain relative overflow-hidden pt-32 md:pt-44"
    >
      {/* Atmosphere: drafting grid fading from the top, one warm copper light */}
      <div aria-hidden className="bg-grid-arch" />
      <div
        aria-hidden
        className="glow-ambient -top-40 right-[-10%] h-[520px] w-[640px] opacity-60"
      />
      <CursorGlow />

      <Container className="relative pb-20 md:pb-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <RevealGroup className="lg:col-span-7" stagger={0.09}>
            <RevealItem>
              <span className="flex items-center gap-3">
                <span aria-hidden className="h-px w-6 bg-accent-text/60" />
                <span className="eyebrow">
                  Senior Software Engineer · Independent Product Builder
                </span>
              </span>
            </RevealItem>

            <RevealItem>
              <h1 className="display-1 mt-7 max-w-2xl text-balance text-ink">
                From idea to a product people can use.
              </h1>
            </RevealItem>

            <RevealItem>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                I combine product thinking, thoughtful UX, and full-stack
                engineering to turn ideas, workflows, and outdated sites into
                polished digital products — from first plan through launch.
              </p>
            </RevealItem>

            <RevealItem>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Button href="#contact" size="lg">
                  Start a Project
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover/btn:translate-x-0.5"
                  />
                </Button>
                <Button href="#work" variant="secondary" size="lg">
                  View Work
                </Button>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="mt-12 max-w-xl border-t border-line pt-5">
                <p className="flex flex-wrap gap-x-2.5 gap-y-1.5 text-sm leading-relaxed text-faint">
                  {trustSignals.map((signal, index) => (
                    <span
                      key={signal}
                      className="inline-flex items-baseline gap-2.5"
                    >
                      {index > 0 && (
                        <span aria-hidden className="text-line-strong">
                          ·
                        </span>
                      )}
                      {signal}
                    </span>
                  ))}
                </p>
              </div>
            </RevealItem>
          </RevealGroup>

          {/* Product Build Snapshot — layered artifact, not an info card */}
          <div className="lg:col-span-5 lg:self-center">
            <RevealGroup stagger={0.1} delay={0.25}>
              <RevealItem variant="scale">
                <div className="relative">
                  {/* Offset backing surface — the layered edge */}
                  <div
                    aria-hidden
                    className="absolute -bottom-2.5 -right-2.5 h-full w-full rounded-[var(--radius-xl)] border border-line bg-surface-2"
                  />
                  <div className="grain relative rounded-[var(--radius-xl)] border border-line bg-surface p-6 shadow-panel md:p-8">
                    <div className="relative flex items-center justify-between">
                      <span className="eyebrow">How projects run</span>
                      <Mark size={22} className="text-accent-text" />
                    </div>

                    <ol className="relative mt-6 flex flex-col">
                      {buildSteps.map((step, index) => (
                        <li key={step.number} className="relative flex gap-5 pb-7 last:pb-0">
                          {/* Fine connecting linework between steps */}
                          {index < buildSteps.length - 1 ? (
                            <span
                              aria-hidden
                              className="absolute left-[13px] top-8 bottom-1 w-px bg-gradient-to-b from-line-strong to-line"
                            />
                          ) : null}
                          <span
                            aria-hidden
                            className="relative z-10 mt-0.5 inline-flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full border border-line-strong bg-elevated font-display text-[11px] font-medium tracking-wide text-bronze"
                          >
                            {step.number}
                          </span>
                          <div>
                            <p className="text-base font-semibold text-ink">
                              {step.title}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted">
                              {step.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </Container>

      <div className="container-edge relative pb-14 md:pb-16">
        <div className="divider-motif" aria-hidden>
          <Mark size={20} />
        </div>
      </div>
    </section>
  );
}
