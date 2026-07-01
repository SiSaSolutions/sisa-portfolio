import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { about } from "@/data/about";
import { AboutHeadshot } from "@/components/sections/AboutHeadshot";

const principles = [
  {
    title: "Clear communication",
    detail: "Plain language, honest timelines, and no jargon for its own sake.",
  },
  {
    title: "Quality execution",
    detail: "Details handled properly — performance, accessibility, maintainability, and polish.",
  },
  {
    title: "Reliable launches",
    detail: "Careful, tested releases and support that doesn't disappear.",
  },
];

const bodyParagraphs = [
  "This site highlights the applications, websites, and digital experiences I design and ship independently — from planning and UX through implementation, launch, and improvement.",
  "I often build with Next.js and React, but they are tools — not the full picture. My experience spans frontend systems, backend application work, databases, APIs, data tooling, and production delivery, with tools chosen to fit the product.",
  "Because I run a highly focused practice, I only take on one client build at a time. That keeps timelines clear, communication direct, and execution dedicated — even alongside my day job.",
  "My work is grounded in solving real user and business problems — careful planning, responsive UX, maintainable code, and launches you can trust.",
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <Container>
        <Reveal className="flex flex-col gap-6">
          <span className="eyebrow">About</span>
          <h2 className="display-2 text-balance text-ink">{about.headline}</h2>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <AboutHeadshot />
            </div>

            <div className="flex flex-col gap-5 lg:col-span-8">
              <p className="text-lg leading-relaxed text-muted text-pretty">
                {about.intro}
              </p>

              <ul className="flex flex-wrap gap-2" aria-label="Education and credentials">
                {about.credentials.map((credential) => (
                  <li key={credential.label}>
                    <Badge>{credential.label}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="flex flex-col gap-4 text-lg leading-relaxed text-muted text-pretty">
                {bodyParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <ul className="flex flex-col divide-y divide-line rounded-[var(--radius-lg)] border border-line bg-surface/40">
                {principles.map((p) => (
                  <li key={p.title} className="p-6">
                    <h3 className="text-base font-semibold text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {p.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
