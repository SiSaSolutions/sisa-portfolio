import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectVisual } from "@/components/sections/ProjectVisual";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";

export function SelectedWork() {
  return (
    <section id="work" className="section-dark grain relative overflow-hidden py-28 md:py-40">
      {/* Cinematic atmosphere: one slow light source + a soft top vignette */}
      <div
        aria-hidden
        className="glow-ambient -top-64 left-1/2 h-[560px] w-[820px] -translate-x-1/2 opacity-50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/25 to-transparent"
      />

      <Container className="relative">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Selected web products and client builds."
            description="A curated set of projects — each scoped, designed, and shipped with product and engineering decisions front and center."
          />
          <Reveal
            delay={0.1}
            className="hidden text-sm font-medium tabular-nums text-faint md:block"
          >
            {String(projects.length).padStart(2, "0")} projects
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col gap-24 md:gap-36">
          {projects.map((project, index) => {
            const flip = index % 2 === 1;
            return (
              <Reveal key={project.slug}>
                <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={cn(
                      "lg:col-span-7",
                      flip && "lg:order-2 lg:col-start-6",
                    )}
                  >
                    <ProjectVisual project={project} priority={index === 0} />
                  </div>

                  <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
                    {/* Case-study header rail: number / year / status */}
                    <div className="flex items-center gap-4 border-b border-line pb-4">
                      <span className="font-display text-2xl font-medium tabular-nums leading-none text-accent-text">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden className="h-4 w-px bg-line-strong" />
                      <span className="text-sm tabular-nums tracking-wide text-faint">
                        {project.year}
                      </span>
                      <Badge
                        tone={project.status === "Live" ? "live" : "default"}
                        className="ml-auto"
                      >
                        {project.status}
                      </Badge>
                    </div>

                    <h3 className="mt-6 font-display text-4xl font-medium tracking-tight text-ink md:text-[2.75rem]">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-xs font-medium uppercase tracking-wider text-bronze">
                      {project.industry}
                    </p>

                    <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">
                      {project.summary}
                    </p>

                    <ul className="mt-7 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li key={tech}>
                          <Badge>{tech}</Badge>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                      <Link
                        href={`/work/${project.slug}`}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-text"
                      >
                        <span className="link-underline">View case study</span>
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                        >
                          Visit live site
                          <ArrowUpRight
                            size={14}
                            className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
