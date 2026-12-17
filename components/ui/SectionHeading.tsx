import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  /** id for the h2, so the section can be labelled by it. */
  id?: string;
  className?: string;
}

/** Consistent section header: eyebrow, editorial title, optional lead. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-5", className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className="display-2 text-ink">
        {title}
      </h2>
      {description ? <p className="lead max-w-xl">{description}</p> : null}
    </div>
  );
}
