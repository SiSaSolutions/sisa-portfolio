import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const positioning = [
  { label: "Role", value: "Senior Software Engineer" },
  { label: "Practice", value: "Independent web development" },
  { label: "Focus", value: "Websites · Web apps · Business tech" },
  { label: "Stack", value: "Next.js · React · TypeScript" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      {/* Subtle technical grid — decorative, low contrast */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-line) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(120% 90% at 50% 0%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 50% 0%, black 30%, transparent 75%)",
        }}
      />

      <Container className="pb-20 md:pb-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 eyebrow">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Available for new projects
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="display-1 mt-6 text-balance text-ink">
                Websites and web apps that give real businesses a serious
                digital edge.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                {site.name} is an independent web-development practice run by a
                senior software engineer. I design and build fast, dependable,
                well-crafted digital experiences — and stay to support them.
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
                <Button href={`mailto:${site.email}`} variant="ghost" size="lg">
                  Contact
                  <ArrowUpRight size={16} />
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Editorial technical composition — no stock imagery */}
          <div className="lg:col-span-5">
            <Reveal delay={0.2}>
              <div className="rounded-[var(--radius-xl)] border border-line bg-surface/60 p-1">
                <div className="rounded-[calc(var(--radius-xl)-0.25rem)] border border-line bg-base/60">
                  <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                    <span className="ml-3 font-mono text-xs text-faint">
                      sisa — profile
                    </span>
                  </div>
                  <dl className="divide-y divide-line">
                    {positioning.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-3 gap-4 px-5 py-4"
                      >
                        <dt className="font-mono text-xs uppercase tracking-wider text-faint">
                          {row.label}
                        </dt>
                        <dd className="col-span-2 text-sm text-ink">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>

      <div className="hairline" />
    </section>
  );
}
