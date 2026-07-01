"use client";

import { useState } from "react";
import Image from "next/image";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * Professional headshot for the About section.
 *
 * Replace the placeholder by adding your photo at:
 *   public/images/eddie-headshot.jpg
 *
 * If you use a different path or format, update `about.headshot` in
 * data/about.ts (src, width, height, alt).
 */
export function AboutHeadshot({ className }: { className?: string }) {
  const [hasError, setHasError] = useState(false);
  const { headshot } = about;
  const initial = site.ownerName.charAt(0).toUpperCase();

  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface/40",
        className,
      )}
    >
      {hasError ? (
        <div
          role="img"
          aria-label="Professional headshot placeholder — add your photo at public/images/eddie-headshot.jpg"
          className="flex h-full flex-col items-center justify-center gap-3 bg-surface-2 px-6 text-center"
        >
          <span
            aria-hidden
            className="flex h-16 w-16 items-center justify-center rounded-full border border-line bg-surface text-2xl font-semibold text-faint"
          >
            {initial}
          </span>
          <span className="text-xs leading-relaxed text-faint">
            Headshot placeholder
          </span>
        </div>
      ) : (
        <Image
          src={headshot.src}
          alt={headshot.alt}
          fill
          sizes="(min-width: 1024px) 280px, 80vw"
          className="object-cover"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
