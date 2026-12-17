import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Mark } from "@/components/brand/Mark";
import { about } from "@/data/about";

/**
 * Ivory About. Meets the person behind the work through direct statements and
 * a concrete example, not a portrait. Consolidates the former hero process
 * panel, Process section and About narrative into one place.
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
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="about-title" className="display-2 mt-5 text-ink">
              {about.headline}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-10">
            <p className="lead text-ink">{about.intro}</p>

            <Reveal as="ol" className="mt-12 divide-y divide-line border-y border-line">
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

            <div className="mt-10 flex gap-4">
              <Mark size={20} className="mt-1 text-link" />
              <p className="body-copy">
                <span className="font-semibold text-ink">
                  {about.example.label}:{" "}
                </span>
                {about.example.body}
              </p>
            </div>

            <ul
              aria-label="Experience and credentials"
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted"
            >
              {about.credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
