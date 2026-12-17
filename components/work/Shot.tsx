import Image, { getImageProps } from "next/image";
import type { ProjectImage } from "@/types";
import { cn } from "@/lib/cn";

/** Below this width a project image may switch to its separately composed crop. */
const SMALL_MEDIA = "(max-width: 767px)";

/**
 * The single image treatment for client work: a hairline-bordered, softly
 * shadowed frame with no browser chrome and no hover effects, so the work
 * itself carries the visual interest. Intrinsic dimensions reserve space and
 * prevent layout shift.
 *
 * When the image has a `small` crop, phones get that composition instead of a
 * shrunken desktop view (art direction via `getImageProps`). Each source
 * carries its own width and height so the reserved space matches the crop.
 */
export function Shot({
  image,
  sizes,
  smallSizes = "calc(100vw - 48px)",
  priority = false,
  className,
}: {
  image: ProjectImage;
  /** Rendered width hint for responsive image selection. */
  sizes: string;
  /** Rendered width hint for the small crop, when there is one. */
  smallSizes?: string;
  priority?: boolean;
  className?: string;
}) {
  // Next 16: `priority` is deprecated; eager + high fetch priority is the
  // recommended treatment for an above-the-fold LCP image.
  const loading = priority ? "eager" : "lazy";
  const fetchPriority = priority ? "high" : "auto";

  if (!image.small) {
    return (
      <div className={cn("shot", className)}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={loading}
          fetchPriority={fetchPriority}
          className="block h-auto w-full"
        />
      </div>
    );
  }

  const { small } = image;
  const {
    props: { srcSet: smallSrcSet },
  } = getImageProps({
    alt: "",
    src: small.src,
    width: small.width,
    height: small.height,
    sizes: smallSizes,
  });
  const { props: large } = getImageProps({
    alt: image.alt,
    src: image.src,
    width: image.width,
    height: image.height,
    sizes,
    loading,
    fetchPriority,
  });

  return (
    <div className={cn("shot", className)}>
      <picture>
        <source
          media={SMALL_MEDIA}
          srcSet={smallSrcSet}
          sizes={smallSizes}
          width={small.width}
          height={small.height}
        />
        {/* Art-directed sources from getImageProps, as the Next.js docs show. */}
        <img {...large} alt={image.alt} className="block h-auto w-full" />
      </picture>
    </div>
  );
}
