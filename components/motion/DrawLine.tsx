"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { easeOutSoft, viewportOnce } from "@/lib/motion";

interface DrawLineProps {
  className?: string;
  orientation?: "horizontal" | "vertical";
  delay?: number;
}

/**
 * Hairline that draws itself in when scrolled into view. Give it size and
 * position via `className` (e.g. `absolute top-3.5 inset-x-0 h-px bg-line-strong`).
 */
export function DrawLine({
  className,
  orientation = "horizontal",
  delay = 0,
}: DrawLineProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div aria-hidden className={className} />;
  }

  const horizontal = orientation === "horizontal";
  return (
    <motion.div
      aria-hidden
      className={cn(horizontal ? "origin-left" : "origin-top", className)}
      initial={horizontal ? { scaleX: 0 } : { scaleY: 0 }}
      whileInView={horizontal ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 1.1, ease: easeOutSoft, delay }}
    />
  );
}
