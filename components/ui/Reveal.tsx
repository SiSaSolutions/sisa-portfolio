"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type RevealTag = "div" | "li" | "ol" | "ul" | "article" | "figure" | "section";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: RevealTag;
  /** Milliseconds to wait after entering view. */
  delay?: number;
}

/**
 * Restrained reveal-on-scroll, built as progressive enhancement.
 *
 * Content is fully visible in the server HTML, so it stays readable when
 * JavaScript is slow, blocked or fails. After hydration, only elements that
 * start below the fold are hidden, and they fade in as they enter view.
 * Anything already on screen (including after a deep link) is left alone, and
 * visitors who prefer reduced motion get no animation at all.
 */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"static" | "pending" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    // Hiding an element that is still below the fold is never visible to the
    // visitor, so this cannot flash. The setState is the effect's purpose:
    // it opts this element into the reveal after measuring it.
    setState("pending");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as "div";
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      data-reveal={state}
      style={
        delay && state !== "static"
          ? { transitionDelay: `${delay}ms` }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
