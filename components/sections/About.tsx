import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/data/about";

/**
 * Ivory About. Meets the person behind the work through direct statements,
 * not a portrait. On desktop the credentials sit under the
 * headline; in the DOM they follow the story, so small screens read who Eddie
 * is before what backs it up.
 */
export function About() {
  return (
    <section
      id="about"
      data-surface="light"
      aria-labelledby="about-title"
      className="border-t border-line py-24 md:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="about-title" className="display-2 mt-5 text-ink">
              {about.headline}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:row-span-2 lg:pt-10">
            <p className="lead text-ink">{about.intro}</p>
            <p className="body-copy mt-5">{about.story}</p>

            <Reveal as="ol" className="mt-12 divide-y divide-line border-t border-line">
              {about.howIWork.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-1 gap-y-2 py-7 sm:grid-cols-[14rem_1fr] sm:gap-x-8"
                >
                  <h3 className="text-base font-semibold leading-7 text-ink">
                    {item.title}
                  </h3>
                  <p className="body-copy">{item.body}</p>
                </li>
              ))}
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:self-start">
            <h3 className="sr-only">Experience and credentials</h3>
            <dl className="divide-y divide-line border-y border-line">
              {about.credentials.map((c) => (
                <div key={c.label} className="flex flex-col gap-1 py-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {c.label}
                  </dt>
                  <dd className="text-[0.9375rem] leading-6 text-ink">{c.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
