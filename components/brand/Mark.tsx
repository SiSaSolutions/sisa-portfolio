import { cn } from "@/lib/cn";

interface MarkProps {
  /** Pixel size of the square mark. */
  size?: number;
  className?: string;
  /** Stroke weight of the paired lines. */
  strokeWidth?: number;
  /** Accessible label; omit for purely decorative use (defaults to hidden). */
  title?: string;
}

/**
 * The SiSa mark — two interlocking, rotationally-symmetric arcs that read as a
 * single connected "S" rhythm. Abstract and ownable rather than a literal
 * letterform. Inherits `currentColor`, so it recolors with its container and
 * works on both light and dark surfaces.
 *
 * Used subtly across the site: nav wordmark, footer, section dividers, loading,
 * favicon, and small decorative details.
 */
export function Mark({
  size = 24,
  className,
  strokeWidth = 2,
  title,
}: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      className={cn("shrink-0", className)}
    >
      {title ? <title>{title}</title> : null}
      {/* Upper arc */}
      <path d="M9 7.5a3.5 3.5 0 1 1 3.5 3.5" />
      {/* Lower arc — 180° rotation of the upper, interlocking through center */}
      <path d="M15 16.5a3.5 3.5 0 1 1 -3.5 -3.5" />
    </svg>
  );
}
