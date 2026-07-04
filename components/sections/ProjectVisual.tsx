import Image from "next/image";
import { Lock, ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/cn";

function hostFromUrl(url?: string): string {
  if (!url) return "sisa";
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "sisa";
  }
}

/**
 * Per-project chrome tint. Pulls a subtle, project-specific hue into the browser
 * frame so Fork & Flower and Clark Spine read as distinct without extra markup.
 */
const accentTint: Record<Project["accent"], string> = {
  amber: "#d8a24e",
  sage: "#8ca37b",
  slate: "#7c93ad",
};

/**
 * Reusable, refined browser-framed project visual.
 *
 * Renders `project.image` via next/image inside a clean (non-terminal) browser
 * mockup: a slim bar with a single tinted status dot and a sans address pill.
 * SVG placeholders are served unoptimized; swap in a raster screenshot and the
 * component optimizes it automatically. Layout is asset-agnostic.
 */
export function ProjectVisual({
  project,
  priority = false,
  className,
}: {
  project: Project;
  priority?: boolean;
  className?: string;
}) {
  const isSvg = project.image.src.endsWith(".svg");
  const tint = accentTint[project.accent];

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-surface-2 shadow-panel ring-1 ring-white/[0.06] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:shadow-card-hover",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: tint }}
          aria-hidden
        />
        <span className="mx-auto inline-flex max-w-[70%] items-center gap-1.5 truncate rounded-full border border-line bg-base/50 px-3 py-1 text-xs text-faint">
          <Lock size={11} aria-hidden />
          {hostFromUrl(project.liveUrl)}
        </span>
        <ArrowUpRight
          size={14}
          aria-hidden
          className="shrink-0 text-faint opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          unoptimized={isSvg}
          priority={priority}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.025]"
        />
        {/* Soft inner glow along the top edge — keeps the frame reading as glass */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.08)]"
        />
      </div>
    </div>
  );
}
