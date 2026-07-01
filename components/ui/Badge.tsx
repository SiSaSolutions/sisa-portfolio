import { cn } from "@/lib/cn";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "default" | "accent" | "live";
}

/** Small pill used for tech tags, statuses, and labels. */
export function Badge({
  tone = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
    default: "border-line-strong bg-surface-2 text-muted",
    accent: "border-accent/30 bg-accent/10 text-accent-text",
    live: "border-accent/40 bg-accent/10 text-accent-text",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide",
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
