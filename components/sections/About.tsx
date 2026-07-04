import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { about } from "@/data/about";
import { AboutHeadshot } from "@/components/sections/AboutHeadshot";

export function About() {
  return (
    <section
      id="about"
      className="border-y border-line bg-surface py-28 md:py-40"
    >
      <Container>
        {/*
         * Desktop: headshot rail on the left spanning both rows, header and
         * narrative on the right. Mobile: headline first, then photo, then
         * narrative (natural DOM order).
         */}
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-16">
          {/* Header */}
          <Reveal className="flex flex-col gap-5 lg:col-span-8 lg:col-start-5">
            <span className="flex items-center gap-3">
              <span aria-hidden className="h-px w-6 bg-accent-text/60" />
              <span className="eyebrow">{about.eyebrow}</span>
            </span>
            <h2 className="display-2 text-balance text-ink">
              {about.headline}
            </h2>
          </Reveal>

          {/* Headshot + compact credibility */}
          <div className="lg:col-span-4 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <Reveal delay={0.05} variant="scale" className="lg:sticky lg:top-28">
              <AboutHeadshot />
            </Reveal>
          </div>

          {/* Narrative, integrated depth, principles */}
          <div className="lg:col-span-8 lg:col-start-5">
            <Reveal delay={0.05} className="flex flex-col gap-5">
              <p className="max-w-2xl text-lg leading-relaxed text-muted text-pretty">
                {about.intro}
              </p>
              {about.narrative.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-2xl text-lg leading-relaxed text-muted text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {/* Integrated engineering depth — editorial list, no cards */}
            <div className="mt-14">
              <Reveal>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-faint">
                  {about.depth.label}
                </h3>
              </Reveal>
              <RevealGroup as="ul" stagger={0.08} className="mt-3 flex flex-col divide-y divide-line border-t border-line">
                {about.depth.groups.map((group, index) => (
                  <RevealItem
                    as="li"
                    key={group.title}
                    className="group grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8"
                  >
                    <div className="flex items-baseline gap-4 md:col-span-4">
                      <span
                        aria-hidden
                        className="font-display text-sm font-medium tabular-nums text-bronze"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h4 className="font-display text-xl font-medium leading-snug text-ink">
                        {group.title}
                      </h4>
                    </div>
                    <div className="md:col-span-8">
                      <p className="max-w-xl text-sm leading-relaxed text-muted text-pretty">
                        {group.description}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed tracking-wide text-faint">
                        {group.stack}
                      </p>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>

            {/* Principles — single compact callout */}
            <Reveal delay={0.1} className="mt-4 border-t border-line pt-9">
              <p className="max-w-xl font-display text-xl font-medium leading-relaxed text-ink text-pretty">
                {about.principles}
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
