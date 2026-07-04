"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easeOutSoft } from "@/lib/motion";

interface HoverLiftProps {
  children: ReactNode;
  className?: string;
  /** Pixels to rise on hover. Keep small — this is a lift, not a jump. */
  lift?: number;
}

/**
 * Gentle hover lift for cards. Pair with CSS `transition-shadow` +
 * `hover:shadow-*` on the child surface so elevation and movement stay in sync.
 */
export function HoverLift({ children, className, lift = 5 }: HoverLiftProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      whileHover={{ y: -lift }}
      transition={{ duration: 0.35, ease: easeOutSoft }}
    >
      {children}
    </motion.div>
  );
}
