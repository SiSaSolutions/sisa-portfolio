import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /**
   * Optional phrase within `title` rendered in serif italic accent — a quiet
   * editorial emphasis. Use sparingly (at most once per page region).
   */
  emphasis?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

function renderTitle(title: string, emphasis?: string) {
  if (!emphasis) return title;
  const index = title.indexOf(emphasis);
  if (index === -1) return title;
  return (
    <>
      {title.slice(0, index)}
      <em className="font-display italic text-accent-text">{emphasis}</em>
      {title.slice(index + emphasis.length)}
    </>
  );
}

/** Consistent section header: hairline-dashed eyebrow, editorial title, lead. */
export function SectionHeading({
  eyebrow,
  title,
  emphasis,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex max-w-2xl flex-col gap-5",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span className="flex items-center gap-3">
          <span
            aria-hidden
            className="h-px w-6 bg-accent-text/60"
          />
          <span className="eyebrow">{eyebrow}</span>
        </span>
      ) : null}
      <h2 className="display-2 text-balance text-ink">
        {renderTitle(title, emphasis)}
      </h2>
      {description ? (
        <p className="max-w-xl text-lg leading-relaxed text-muted text-pretty">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
