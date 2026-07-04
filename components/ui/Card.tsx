import { cn } from "@/lib/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Adds a subtle interactive hover treatment (border + surface shift). */
  interactive?: boolean;
  /** Adds elevation: resting shadow that deepens with a gentle rise on hover. */
  lift?: boolean;
}

/** Surface panel with a hairline border and consistent radius. */
export function Card({
  interactive = false,
  lift = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border border-line bg-surface",
        interactive &&
          "transition-colors duration-300 hover:border-line-strong hover:bg-surface-2",
        lift &&
          "shadow-card transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
