import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Shot } from "@/components/work/Shot";
import { WorkFigure } from "@/components/work/WorkFigure";
import { getProject, projects } from "@/data/projects";
import { getTestimonialFor } from "@/data/testimonials";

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

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const quote = getTestimonialFor(project.slug);
  const live = project.status === "Live";

  return (
    <>
      {/* Midnight introduction */}
      <section
        data-surface="dark"
        className="section-dark pt-28 pb-12 md:pt-36 lg:pb-0"
      >
        <Container>
          <Link
            href="/#work"
            className="text-link inline-flex min-h-11 items-center gap-2 text-sm"
          >
            <ArrowLeft size={16} aria-hidden />
            All work
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-7">
              <p className="eyebrow">{project.industry}</p>
              <h1 id="case-title" className="display-1 mt-5 text-ink">
                {project.name}
              </h1>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="lead">{project.summary}</p>
              <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                <span>
                  Status:{" "}
                  <span className="font-semibold text-ink">{project.status}</span>
                </span>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link inline-flex min-h-11 items-center gap-1.5 font-medium"
                  >
                    Visit the live site
                    <ArrowUpRight size={15} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <span>Not yet public</span>
                )}
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-12 lg:mt-16 lg:translate-y-24">
            <Shot
              image={project.images.hero}
              sizes="(min-width: 1280px) 1200px, 100vw"
              priority
            />
          </div>
        </Container>
      </section>

      {/* Ivory body */}
      <article
        data-surface="light"
        aria-labelledby="case-title"
        className="pt-12 pb-24 md:pb-32 lg:pt-40"
      >
        <Container>
          <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-5">
              <h2 className="eyebrow">The goal</h2>
              <p className="display-3 mt-4 text-ink">{project.goal}</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-9">
              <h2 className="text-sm font-semibold text-ink">What I delivered</h2>
              <ul className="mt-3 flex flex-col divide-y divide-line border-y border-line">
                {project.services.map((s) => (
                  <li key={s} className="py-2.5 text-[0.9375rem] text-muted">
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">
                Built with {project.stack.join(", ")}.
              </p>
            </div>
          </div>

          {/* Decisions, each tied to what a customer needs to do */}
          <section
            aria-labelledby="decisions-title"
            className="mt-20 border-t border-line pt-12 md:mt-28"
          >
            <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
              <div className="lg:col-span-5">
                <h2 id="decisions-title" className="display-2 text-ink">
                  Decisions, and who they serve
                </h2>
              </div>
              <ol className="lg:col-span-7 divide-y divide-line border-y border-line">
                {project.decisions.map((d, i) => {
                  const detail = d.figure?.layout === "detail";
                  return (
                    <li
                      key={d.title}
                      className="grid grid-cols-[2rem_1fr] gap-x-3 py-8"
                    >
                      <span
                        aria-hidden
                        className="font-display text-lg leading-7 text-link"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div
                        className={
                          detail
                            ? "grid grid-cols-1 gap-y-8 sm:grid-cols-[minmax(0,1fr)_16rem] sm:gap-x-8"
                            : undefined
                        }
                      >
                        <div>
                          <h3 className="text-lg font-semibold leading-7 text-ink">
                            {d.title}
                          </h3>
                          <p className="body-copy mt-2">{d.decision}</p>
                          <p className="mt-3 text-base leading-7 text-ink text-pretty">
                            <span className="font-semibold">
                              What it means for customers:{" "}
                            </span>
                            {d.customerNeed}
                          </p>
                        </div>
                        {d.figure ? (
                          detail ? (
                            <WorkFigure
                              figure={d.figure}
                              sizes="(min-width: 640px) 256px, 304px"
                              className="max-w-[19rem]"
                            />
                          ) : (
                            <WorkFigure
                              figure={d.figure}
                              sizes="(min-width: 1280px) 650px, (min-width: 1024px) 50vw, calc(100vw - 96px)"
                              smallSizes="calc(100vw - 96px)"
                              className="mt-8"
                            />
                          )
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          {/* Verified vs client-reported */}
          <section
            aria-labelledby="evidence-title"
            className="mt-20 border-t border-line pt-12 md:mt-28"
          >
            <h2 id="evidence-title" className="sr-only">
              What is verified, and what the client says
            </h2>
            <div className="grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-10">
              <div className="lg:col-span-6">
                <h3 className="eyebrow">Verified in the build</h3>
                <ul className="mt-5 flex flex-col divide-y divide-line border-y border-line">
                  {project.verified.map((v) => (
                    <li
                      key={v.text}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <span className="text-[0.9375rem] leading-6 text-ink text-pretty">
                        {v.text}
                      </span>
                      <span className="shrink-0 text-sm text-muted">
                        {v.source}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-6 text-muted">
                  Checked directly on the {live ? "live site" : "preview build"}{" "}
                  and in the code, December 2026. No traffic, booking or
                  performance figures are claimed here.
                </p>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <h3 className="eyebrow">In the client’s words</h3>
                {quote ? (
                  <figure className="mt-5 border-l-2 border-link pl-6">
                    <blockquote>
                      <p className="font-display text-2xl leading-snug text-ink text-pretty">
                        “{quote.quote}”
                      </p>
                    </blockquote>
                    <figcaption className="mt-5 text-sm text-muted">
                      <span className="font-semibold text-ink">{quote.name}</span>
                      , {quote.business}
                    </figcaption>
                  </figure>
                ) : (
                  <p className="body-copy mt-5">
                    This project is still in development, so there is no client
                    feedback to share yet.
                  </p>
                )}
              </div>
            </div>
          </section>
        </Container>
      </article>

      {/* Midnight close */}
      <section
        data-surface="dark"
        aria-labelledby="next-title"
        className="section-dark py-20 md:py-28"
      >
        <Container>
          <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-6">
              <h2 id="next-title" className="display-2 text-ink">
                Thinking about a site like this?
              </h2>
              <p className="lead mt-5 max-w-md">
                Tell me about your business and what you’d like your website to
                do.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Button href="/#contact" size="lg">
                  Start a conversation
                  <ArrowRight size={18} aria-hidden />
                </Button>
                <Button href="/#work" variant="quiet">
                  Back to the work
                </Button>
              </div>
            </div>
            {next && next.slug !== project.slug ? (
              <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
                <p className="eyebrow">Next project</p>
                <Link
                  href={`/work/${next.slug}`}
                  className="group mt-3 inline-block font-display text-3xl leading-tight text-ink"
                >
                  <span className="underline decoration-link decoration-1 underline-offset-[0.2em] group-hover:decoration-2">
                    {next.name}
                  </span>
                  <ArrowRight
                    size={22}
                    aria-hidden
                    className="ml-2 inline align-[-0.1em] text-link"
                  />
                </Link>
                <p className="mt-2 text-sm text-muted">
                  {next.industry} · {next.status}
                </p>
              </div>
            ) : null}
          </div>
        </Container>
      </section>
    </>
  );
}
