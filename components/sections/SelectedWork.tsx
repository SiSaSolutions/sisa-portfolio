import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Shot } from "@/components/work/Shot";
import { WorkFigure } from "@/components/work/WorkFigure";
import { projects } from "@/data/projects";
import { getTestimonialFor } from "@/data/testimonials";

/**
 * Ivory Work section. Opens with the caption of the project whose screenshot
 * crosses over from the Midnight hero, aligned to the same seven columns, then
 * tells that project's story beside the client's own words. Clark Spine
 * follows as work in development.
 */
export function SelectedWork() {
  const [featured, ...rest] = projects;
  const quote = getTestimonialFor(featured.slug);

  return (
    <section
      id="work"
      data-surface="light"
      aria-labelledby="work-title"
      className="pt-10 pb-24 md:pb-32 lg:pt-32"
    >
      <Container>
        {/* Caption row — continues the hero screenshot across the boundary */}
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-10">
          <h2 id="work-title" className="eyebrow lg:col-span-5 lg:pt-5">
            Selected work
          </h2>
          <div className="border-t border-line pt-5 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="display-3 text-ink">
                <Link
                  href={`/work/${featured.slug}`}
                  className="decoration-link decoration-1 underline-offset-[0.2em] hover:underline focus-visible:underline"
                >
                  {featured.name}
                </Link>
              </h3>
              {featured.liveUrl ? (
                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-center gap-1.5 text-sm font-medium"
                >
                  Visit the live site
                  <ArrowUpRight size={15} aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-muted">
              {featured.industry} · {featured.status}
            </p>
          </div>
        </div>

        {/* The story, beside the client's words */}
        <div className="mt-14 grid grid-cols-1 gap-y-14 md:mt-20 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">The goal</p>
            <p className="display-3 mt-4 text-ink">{featured.goal}</p>

            {quote ? (
              <figure className="mt-12 border-l-2 border-link pl-6">
                <blockquote>
                  <p className="font-display text-2xl leading-snug text-ink text-pretty md:text-[1.75rem]">
                    “{quote.quote}”
                  </p>
                </blockquote>
                <figcaption className="mt-5 text-sm text-muted">
                  <span className="font-semibold text-ink">{quote.name}</span>,{" "}
                  {quote.business}
                </figcaption>
              </figure>
            ) : null}
          </div>

          <div className="lg:col-span-7">
            {featured.images.feature ? (
              <Reveal>
                <WorkFigure
                  figure={featured.images.feature}
                  sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
                />
              </Reveal>
            ) : null}

            <ol className="mt-12 divide-y divide-line border-y border-line">
              {featured.decisions.map((d, i) => (
                <li key={d.title} className="grid grid-cols-[2rem_1fr] gap-x-3 py-7">
                  <span
                    aria-hidden
                    className="font-display text-lg leading-7 text-link"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold leading-7 text-ink">
                      {d.title}
                    </h4>
                    <p className="body-copy mt-2">{d.decision}</p>
                    <p className="mt-3 text-base leading-7 text-ink text-pretty">
                      <span className="font-semibold">For her clients: </span>
                      {d.customerNeed}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <Link
              href={`/work/${featured.slug}`}
              className="text-link mt-8 inline-flex min-h-11 items-center gap-2 text-base font-medium"
            >
              Read the Fork &amp; Flower case study
              <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
        </div>

        {/* Work in development */}
        {rest.map((project) => (
          <article
            key={project.slug}
            aria-labelledby={`${project.slug}-title`}
            className="mt-24 grid grid-cols-1 gap-y-10 border-t border-line pt-12 md:mt-32 lg:grid-cols-12 lg:gap-x-10"
          >
            <div className="lg:col-span-5">
              <p className="eyebrow">{project.status}</p>
              <h3
                id={`${project.slug}-title`}
                className="display-3 mt-4 text-ink"
              >
                {project.name}
              </h3>
              <p className="mt-2 text-sm text-muted">{project.industry}</p>
              <p className="body-copy mt-6">{project.summary}</p>
              <ul className="mt-8 flex flex-col gap-4">
                {project.decisions.map((d) => (
                  <li key={d.title} className="border-l border-line-strong pl-4">
                    <p className="text-sm font-semibold text-ink">{d.title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted text-pretty">
                      {d.customerNeed}
                    </p>
                  </li>
                ))}
              </ul>
              <Link
                href={`/work/${project.slug}`}
                className="text-link mt-8 inline-flex min-h-11 items-center gap-2 text-base font-medium"
              >
                See how {project.name} is coming together
                <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
            <Reveal className="lg:col-span-7">
              <Shot
                image={project.images.hero}
                sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
              />
            </Reveal>
          </article>
        ))}
      </Container>
    </section>
  );
}
