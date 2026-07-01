import Image from "next/image";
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
 * Reusable browser-framed project visual.
 *
 * Renders `project.image` via next/image inside a lightweight browser mockup.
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

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface shadow-2xl shadow-black/40",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="mx-auto max-w-[70%] truncate rounded-full bg-base px-4 py-1 font-mono text-xs text-faint">
          {hostFromUrl(project.liveUrl)}
        </span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          unoptimized={isSvg}
          priority={priority}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
