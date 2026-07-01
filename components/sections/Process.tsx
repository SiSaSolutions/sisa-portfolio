import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section
      id="process"
      className="border-y border-line bg-surface py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="A simple path from idea to launch."
          description="Four clear stages, so you always know where the project stands and what happens next."
        />

        <ol className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal as="li" key={step.step} delay={index * 0.06}>
              <div className="flex h-full flex-col bg-base p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-medium text-accent-text">
                    {step.step}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-faint">
                    Step {index + 1} of {processSteps.length}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
