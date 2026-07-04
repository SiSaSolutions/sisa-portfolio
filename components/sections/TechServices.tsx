import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { techServices } from "@/data/services";

/**
 * Quiet "availability strip" closing out the Pricing area. Intentionally
 * rendered as a divider-topped footnote — no card surface — so it reads as a
 * secondary local offering rather than a fourth package.
 */
export function TechServices() {
  return (
    <section className="-mt-16 pb-6 md:-mt-28">
      <Container>
        <Reveal>
          <div className="border-t border-line pt-8 md:pt-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-12">
              <div className="max-w-md">
                <span className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-6 bg-accent-text/60" />
                  <span className="eyebrow">Also available locally</span>
                </span>
                <h3 className="mt-3 font-display text-lg font-medium tracking-tight text-ink md:text-xl">
                  {techServices.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted/90">
                  {techServices.description}
                </p>
              </div>

              <div className="flex flex-col gap-4 md:max-w-sm md:items-end md:pt-1">
                <RevealGroup
                  as="ul"
                  stagger={0.04}
                  className="flex flex-wrap gap-1.5 md:justify-end"
                >
                  {techServices.items.map((item) => (
                    <RevealItem as="li" key={item}>
                      <Badge className="border-line/70 bg-transparent px-2 py-0.5 text-[11px] text-faint transition-colors duration-300 hover:border-line-strong hover:bg-surface hover:text-muted">
                        {item}
                      </Badge>
                    </RevealItem>
                  ))}
                </RevealGroup>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-text"
                >
                  <span className="link-underline">Ask about local support</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
