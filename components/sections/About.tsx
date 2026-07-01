import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const principles = [
  {
    title: "Clear communication",
    detail: "Plain language, honest timelines, and no jargon for its own sake.",
  },
  {
    title: "Quality execution",
    detail: "Details handled properly — performance, accessibility, and polish.",
  },
  {
    title: "Reliable launches",
    detail: "Careful, tested releases and support that doesn't disappear.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal className="flex flex-col gap-6">
              <span className="eyebrow">About</span>
              <h2 className="display-2 text-balance text-ink">
                Enterprise engineering discipline, applied to your business.
              </h2>
              <div className="flex flex-col gap-4 text-lg leading-relaxed text-muted text-pretty">
                <p>
                  I&apos;m {site.ownerName} — by day, a senior software engineer
                  at a major telecommunications company, building and maintaining
                  software that has to be reliable at scale. SiSa is where I bring
                  that same discipline to independent web development.
                </p>
                <p>
                  Because I run a highly focused practice, I only take on one
                  client build at a time. That keeps timelines clear, communication
                  direct, and execution dedicated — even alongside my day job.
                </p>
                <p>
                  That background shapes how I work: careful planning, clean
                  implementation, and launches you can trust. I care about clear
                  communication — translating a business idea into a professional
                  digital experience without leaving you lost in technical detail.
                </p>
                <p>
                  The result is work that pairs thoughtful design with technically
                  sound engineering — websites and systems built to last, not just
                  to look good on launch day.
                </p>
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
