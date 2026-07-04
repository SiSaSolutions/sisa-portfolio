"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Mark } from "@/components/brand/Mark";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav item for the section crossing the upper band
  // of the viewport. Tracks the six nav targets and is hash-aware on load.
  useEffect(() => {
    const ids = nav.map((item) => item.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    // No explicit hash fast-path needed: the observer delivers initial
    // intersection state on observe, which covers hash deep-links too.
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting);
        }
        // Among sections in the band, pick the topmost one.
        let topId = "";
        let topPos = Infinity;
        for (const section of sections) {
          if (!visible.get(section.id)) continue;
          const top = section.getBoundingClientRect().top;
          if (top < topPos) {
            topPos = top;
            topId = section.id;
          }
        }
        if (topId) setActiveId(topId);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    // Permanent midnight masthead. At the top of the home page it sits flush
    // against the midnight hero (same base), so it reads as one surface; on
    // scroll (and on light subpages) it becomes a translucent navy bar.
    <header
      className={cn(
        "section-dark fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-b border-line bg-base/85 shadow-[0_1px_0_rgba(0,0,0,0.06),0_8px_24px_-20px_rgba(0,0,0,0.6)] backdrop-blur-lg"
          : "border-b border-transparent bg-base",
      )}
    >
      <nav
        aria-label="Primary"
        className="container-edge flex h-16 items-center justify-between md:h-20"
      >
        <a
          href="#top"
          className="group inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-ink"
        >
          <Mark
            size={22}
            className="text-accent-text transition-transform duration-300 group-hover:rotate-[24deg]"
          />
          {site.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active = activeId === item.href.slice(1);
            return (
              <li key={item.href} className="relative">
                <a
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "relative py-1 text-sm transition-colors duration-300 hover:text-ink",
                    active ? "text-ink" : "link-underline text-muted",
                  )}
                >
                  {item.label}
                </a>
                {active ? (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] rounded-full bg-cool"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                    }
                  />
                ) : null}
              </li>
            );
          })}
        </ul>

        <div className="hidden md:block">
          <Button href="#contact" size="sm">
            Start a Project
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-line bg-base md:hidden"
          >
            <ul className="container-edge flex flex-col py-4">
              {nav.map((item) => {
                const active = activeId === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "location" : undefined}
                      className={cn(
                        "block rounded-[var(--radius-md)] px-2 py-3 text-base transition-colors hover:bg-surface hover:text-ink",
                        active ? "text-ink" : "text-muted",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className="pt-3">
                <Button
                  href="#contact"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Start a Project
                </Button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
