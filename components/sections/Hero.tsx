import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Shot } from "@/components/work/Shot";
import { projects } from "@/data/projects";

/**
 * Midnight introduction. The offer, who does the work, and the first project
 * in the opening viewport.
 *
 * Desktop: the Fork & Flower screenshot sits on the right seven columns and
 * extends into the Ivory Work section below, where its caption begins on the
 * same column lines, so the eye follows one project across the color change.
 * Mobile: plain document order (copy → actions → image), no overlap.
 *
 * Nothing here is animated or hidden before hydration, so the introduction
 * and the work stay visible if JavaScript is slow or fails.
 */
export function Hero() {
  const featured = projects[0];

  return (
    <section
      id="top"
      data-surface="dark"
      aria-labelledby="hero-title"
      className="section-dark pt-28 pb-14 md:pt-36 lg:pb-0"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5 lg:pb-16">
            <p className="eyebrow">Web design &amp; development</p>
            <h1 id="hero-title" className="display-1 mt-6 text-ink">
              A website that feels like{" "}
              <em className="emphasis font-normal">your business.</em>
            </h1>
            <p className="lead mt-6 max-w-md">
              I’m Eddie. I design and build websites for local businesses and
              independent professionals. From our first conversation through
              launch, you work directly with me.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button href="#work" size="lg">
                See the work
                <ArrowDown size={18} aria-hidden />
              </Button>
              <Button href="#contact" variant="quiet">
                Tell me about your project
                <ArrowUpRight size={18} aria-hidden />
              </Button>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-7 lg:self-center lg:translate-y-32">
            <Shot
              image={featured.images.hero}
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
