import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export function Capabilities() {
  return (
    <section id="services" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Capabilities"
          title="Full-stack capabilities for web products."
          description="Practical outcomes across design, engineering, integrations, and delivery — not one-size-fits-all templates."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.title}
                delay={(index % 4) * 0.05}
                as="div"
              >
                <Card interactive className="h-full p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-line bg-accent/8 text-accent-text">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <p className="mt-4 text-xs text-faint">
                    {service.points.join(" · ")}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
