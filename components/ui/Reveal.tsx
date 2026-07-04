"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  fadeIn,
  fadeRise,
  scaleIn,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import type { Variants } from "framer-motion";

type RevealTag = "div" | "section" | "li" | "ol" | "ul" | "article" | "span";

const variantMap = {
  "fade-rise": fadeRise,
  fade: fadeIn,
  scale: scaleIn,
} as const;

type VariantName = keyof typeof variantMap;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger helper: delay in seconds. */
  delay?: number;
  as?: RevealTag;
  variant?: VariantName;
}

function useRevealVariants(
  name: VariantName,
  delay: number,
): Variants {
  const base = variantMap[name];
  if (delay === 0) return base;
  const visible = base.visible as Record<string, unknown>;
  const transition = visible.transition as Record<string, unknown>;
  return {
    ...base,
    visible: { ...visible, transition: { ...transition, delay } },
  };
}

/**
 * Subtle reveal-on-scroll wrapper. Motion is intentionally small and is fully
 * disabled for visitors who prefer reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  variant = "fade-rise",
}: RevealProps) {
  const reduce = useReducedMotion();
  const variants = useRevealVariants(variant, delay);

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  as?: RevealTag;
  /** Seconds between each child's entrance. */
  stagger?: number;
  /** Delay in seconds before the first child starts. */
  delay?: number;
}

/**
 * Stagger container: children rendered with <RevealItem> animate in sequence
 * when the group scrolls into view.
 */
export function RevealGroup({
  children,
  className,
  as = "div",
  stagger = 0.08,
  delay = 0,
}: RevealGroupProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer(stagger, delay)}
    >
      {children}
    </MotionTag>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  as?: RevealTag;
  variant?: VariantName;
}

/** Child of <RevealGroup>; inherits the group's staggered timeline. */
export function RevealItem({
  children,
  className,
  as = "div",
  variant = "fade-rise",
}: RevealItemProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as];
  return (
    <MotionTag className={className} variants={variantMap[variant]}>
      {children}
    </MotionTag>
  );
}
