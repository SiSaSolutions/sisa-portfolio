"use client";

import { useState } from "react";
import Image from "next/image";
import { Mark } from "@/components/brand/Mark";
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

  return (
    <figure className={cn("w-full max-w-[300px]", className)}>
      {/* Editorial frame — deeper offset matting with a quiet grain wash */}
      <div className="relative">
        <div
          aria-hidden
          className="absolute -right-3 -top-3 h-full w-full rounded-[var(--radius-lg)] border border-line bg-surface-2"
        />
        <div
          aria-hidden
          className="grain absolute -right-3 -top-3 h-full w-full rounded-[var(--radius-lg)]"
        />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-surface shadow-card">
          {hasError ? (
            /*
             * Quiet editorial placeholder shown until a real photo exists —
             * a soft tonal wash, an inset hairline frame, and a small brand
             * mark anchored to the lower corner. No instructional copy.
             */
            <div
              role="img"
              aria-label="Portrait of Eddie coming soon"
              className="relative h-full bg-gradient-to-b from-surface-2 to-surface"
            >
              <div
                aria-hidden
                className="absolute inset-3 rounded-[calc(var(--radius-lg)-6px)] border border-line"
              />
              <Mark
                size={22}
                strokeWidth={1.5}
                className="absolute bottom-6 left-6 text-accent-text/50"
              />
            </div>
          ) : (
            /*
             * Real headshot: drop your image at public/images/eddie-headshot.jpg
             * and update about.headshot in data/about.ts if needed.
             */
            <Image
              src={headshot.src}
              alt={headshot.alt}
              fill
              sizes="(min-width: 1024px) 300px, 80vw"
              className="object-cover"
              onError={() => setHasError(true)}
            />
          )}
        </div>
      </div>

      <figcaption className="mt-5 flex w-full max-w-[300px] flex-col">
        <div className="flex flex-col gap-1">
          <span className="font-display text-lg font-medium text-ink">
            {site.ownerName}
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-bronze">
            {site.professionalTitle}
          </span>
        </div>

        <ul className="mt-4 flex flex-col divide-y divide-line border-y border-line">
          {about.credentials.map((credential, index) => (
            <li
              key={credential}
              className={cn(
                "py-2.5 text-xs leading-relaxed tracking-wide text-pretty",
                index === 0 ? "text-muted" : "text-faint",
              )}
            >
              {credential}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
