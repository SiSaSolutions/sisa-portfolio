import { cn } from "@/lib/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Adds a subtle interactive hover treatment. */
  interactive?: boolean;
}

/** Surface panel with a hairline border and consistent radius. */
export function Card({
  interactive = false,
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
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
