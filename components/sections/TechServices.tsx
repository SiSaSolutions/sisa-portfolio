import { Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { techServices } from "@/data/services";

/**
 * Secondary, intentionally understated service line. Kept visually quieter than
 * the primary web offerings, with room to grow into a dedicated page later.
 */
export function TechServices() {
  return (
    <section className="pb-8">
      <Container>
        <Reveal>
          <div className="rounded-[var(--radius-lg)] border border-line bg-surface/40 p-8 md:p-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-line bg-base text-muted">
                    <Wrench size={16} strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-faint">
                    Also available
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium text-ink">
                  {techServices.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {techServices.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 md:max-w-sm md:justify-end">
                {techServices.items.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
