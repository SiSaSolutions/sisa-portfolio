"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const SPRING = { stiffness: 38, damping: 20, mass: 0.65 };
const OPACITY_SPRING = { stiffness: 100, damping: 26, mass: 0.45 };
const GLOW_SIZE = 520;
/** px/ms — above this, opacity tapers to limit bright streaks on fast moves */
const SPEED_SOFT_CAP = 1.75;
const OPACITY_PEAK = 0.88;
const OPACITY_FLOOR = 0.42;

const GLOW_GRADIENT =
  "radial-gradient(circle at center, color-mix(in oklab, var(--color-accent) 17%, transparent) 0%, color-mix(in oklab, var(--color-accent) 11%, transparent) 24%, color-mix(in oklab, var(--color-accent) 5%, transparent) 50%, transparent 72%)";

/**
 * Subtle cursor-following accent glow. Mount inside a `position: relative`
 * container (with `overflow: hidden`); the glow trails the pointer across
 * that container. Renders nothing for touch input, mobile layouts, or reduced motion.
 */
export function CursorGlow() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const opacity = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);
  const springOpacity = useSpring(opacity, OPACITY_SPRING);

  useEffect(() => {
    if (reduce) return;

    const mq = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const updateActive = () => setActive(mq.matches);
    updateActive();
    mq.addEventListener("change", updateActive);
    return () => mq.removeEventListener("change", updateActive);
  }, [reduce]);

  useEffect(() => {
    if (reduce || !active) return;
    const el = ref.current?.parentElement;
    if (!el) return;

    let lastX = 0;
    let lastY = 0;
    let lastT = 0;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);

      const now = performance.now();
      const dt = Math.max(now - lastT, 1);
      const speed = Math.hypot(e.clientX - lastX, e.clientY - lastY) / dt;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;

      const t = Math.min(speed / SPEED_SOFT_CAP, 1);
      opacity.set(OPACITY_PEAK - t * (OPACITY_PEAK - OPACITY_FLOOR));
    };

    const onLeave = () => {
      x.set(-600);
      y.set(-600);
      opacity.set(0);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, active, x, y, opacity]);

  if (reduce || !active) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <motion.div
        className="absolute rounded-full"
        style={{
          width: GLOW_SIZE,
          height: GLOW_SIZE,
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: GLOW_GRADIENT,
          filter: "blur(46px)",
          opacity: springOpacity,
        }}
      />
    </div>
  );
}
