import { Container } from "@/components/ui/Container";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DrawLine } from "@/components/motion/DrawLine";
import { processSteps } from "@/data/process";

const stepCircle =
  "relative z-10 inline-flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full border border-line-strong bg-elevated font-display text-[11px] font-medium tracking-wide text-bronze";

export function Process() {
  return (
    <section
      id="process"
      className="border-y border-line bg-surface py-20 md:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="A simple path from idea to launch."
          description="Four clear stages, so you always know where the project stands and what happens next."
          className="max-w-xl gap-3 [&>p]:text-base [&>p]:leading-relaxed"
        />

        <div className="relative mt-10 md:mt-12">
          <DrawLine className="absolute inset-x-[13px] top-[13px] hidden h-px bg-line-strong lg:block" />

          <RevealGroup
            as="ol"
            stagger={0.12}
            className="grid grid-cols-1 gap-y-0 lg:grid-cols-4 lg:gap-x-8"
          >
            {processSteps.map((step, index) => {
              const last = index === processSteps.length - 1;
              return (
                <RevealItem
                  as="li"
                  key={step.step}
                  className="relative flex gap-5 pb-8 last:pb-0 lg:flex-col lg:gap-0 lg:pb-0"
                >
                  {!last ? (
                    <span
                      aria-hidden
                      className="absolute left-[13px] top-8 bottom-0 w-px bg-gradient-to-b from-line-strong to-line lg:hidden"
                    />
                  ) : null}

                  <span aria-hidden className={stepCircle}>
                    {step.step}
                  </span>

                  <div className="min-w-0 lg:mt-5">
                    <h3 className="text-base font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted text-pretty">
                      {step.description}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
