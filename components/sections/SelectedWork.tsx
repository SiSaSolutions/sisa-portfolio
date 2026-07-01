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
    <section id="work" className="section-dark py-24 md:py-32">
      <Container>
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

        <div className="mt-16 flex flex-col gap-20 md:gap-28">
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
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold tabular-nums text-accent-text">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm tabular-nums text-faint">
                        {project.year}
                      </span>
                      <Badge tone={project.status === "Live" ? "live" : "default"}>
                        {project.status}
                      </Badge>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-medium text-ink md:text-4xl">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm text-faint">{project.industry}</p>

                    <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">
                      {project.summary}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li key={tech}>
                          <Badge>{tech}</Badge>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <Link
                        href={`/work/${project.slug}`}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-text"
                      >
                        View case study
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                        >
                          Visit live site
                          <ArrowUpRight size={14} />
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
