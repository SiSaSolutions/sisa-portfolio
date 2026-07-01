import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ProjectVisual } from "@/components/sections/ProjectVisual";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Case study" };

  return {
    title: `${project.name} — Case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — Case study`,
      description: project.summary,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <article className="pt-32 pb-24 md:pt-40">
      <Container>
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} />
          All work
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="text-sm tabular-nums text-faint">{project.year}</span>
          <Badge tone={project.status === "Live" ? "live" : "default"}>
            {project.status}
          </Badge>
        </div>

        <h1 className="display-1 mt-4 max-w-4xl text-balance text-ink">
          {project.name}
        </h1>
        <p className="mt-4 text-lg text-muted">{project.industry}</p>

        <div className="mt-12">
          <ProjectVisual project={project} priority />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-faint">
              Overview
            </h2>
            <p className="mt-4 text-xl leading-relaxed text-ink text-pretty">
              {project.summary}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted text-pretty">
              {project.overview}
            </p>

            <div className="mt-10 rounded-[var(--radius-lg)] border border-line bg-surface/40 p-6">
              <p className="text-sm leading-relaxed text-muted">
                A full write-up of this project — goals, decisions, and results —
                is in progress. In the meantime, you can view the live site or
                get in touch to hear more.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-text"
                  >
                    Visit live site
                    <ArrowUpRight size={15} />
                  </a>
                ) : null}
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  Start a similar project
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="flex flex-col gap-8 rounded-[var(--radius-lg)] border border-line bg-surface/40 p-6">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-faint">
                  Services
                </h2>
                <ul className="mt-3 flex flex-col gap-2">
                  {project.services.map((service) => (
                    <li key={service} className="text-sm text-muted">
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-faint">
                  Stack
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <Badge>{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}
