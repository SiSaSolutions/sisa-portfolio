import type { ProjectFigure } from "@/types";
import { cn } from "@/lib/cn";
import { Shot } from "@/components/work/Shot";

/**
 * A screenshot of client work with its caption kept directly beneath it, so
 * the explanation never drifts away from the image it describes.
 */
export function WorkFigure({
  figure,
  sizes,
  smallSizes,
  className,
}: {
  figure: ProjectFigure;
  sizes: string;
  smallSizes?: string;
  className?: string;
}) {
  return (
    <figure className={cn("m-0", className)}>
      <Shot image={figure.image} sizes={sizes} smallSizes={smallSizes} />
      <figcaption className="mt-3 text-sm leading-6 text-muted text-pretty">
        {figure.caption}
      </figcaption>
    </figure>
  );
}
