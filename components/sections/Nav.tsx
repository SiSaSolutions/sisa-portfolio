"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Mark } from "@/components/brand/Mark";

type Surface = "dark" | "light";

/**
 * Fixed header that takes on the surface beneath it.
 *
 * Every section declares `data-surface="dark|light"`. The header reads which
 * surface sits under its bottom edge and re-scopes itself to match: Midnight
 * (solid, seamless with the hero) or Ivory (solid with a hairline). It
 * re-checks on scroll, resize, hash changes, route changes and back/forward
 * cache restores, so deep links, scrolling backward and returning from a case
 * study all resolve correctly. Without JavaScript it stays a solid Midnight
 * bar, which is legible over both surfaces.
 */
export function Nav() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const [surface, setSurface] = useState<Surface>("dark");
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [open, setOpen] = useState(false);

  const measure = useCallback(() => {
    const header = headerRef.current;
    if (!header) return;
    const probe = header.offsetHeight;

    let next: Surface = "dark";
    for (const el of document.querySelectorAll<HTMLElement>("[data-surface]")) {
      const r = el.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) {
        next = el.dataset.surface === "light" ? "light" : "dark";
      }
    }
    setSurface(next);
    setScrolled(window.scrollY > 4);

    // Scroll-spy on the homepage: the last nav section whose top has passed
    // 40% of the viewport is the current one.
    let current = "";
    for (const item of nav) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
        current = item.id;
      }
    }
    setActiveId(current);
  }, []);

  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    schedule();
    // Soft navigations restore scroll after paint; measure once more.
    const settle = window.setTimeout(measure, 150);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("pageshow", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [measure, pathname]);

  // Close the menu on route change.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  // Mobile menu: focus, Escape, inert background, no body scroll.
  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const onHome = pathname === "/";
  const light = surface === "light" && !open;

  return (
    <header
      ref={headerRef}
      data-header-surface={light ? "light" : "dark"}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-200",
        light ? "section-light border-line" : "section-dark",
        !light && (scrolled || open ? "border-line" : "border-transparent"),
      )}
    >
      <nav
        aria-label="Primary"
        className="container-edge flex h-16 items-center justify-between gap-6 md:h-20"
      >
        <Link
          href="/#top"
          className="inline-flex min-h-11 items-center gap-2 font-display text-2xl text-ink"
          aria-label={`${site.name}, home`}
        >
          <Mark size={22} className="text-link" />
          {site.name}
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active = onHome && activeId === item.id;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center text-sm underline-offset-[0.5em] transition-colors hover:text-ink",
                    active
                      ? "text-ink underline decoration-link decoration-2"
                      : "text-muted",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:block">
          <Button href="/#contact" variant="secondary">
            Start a conversation
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="section-dark h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line md:hidden"
      >
        <ul className="container-edge flex flex-col py-6">
          {nav.map((item, i) => (
            <li key={item.href} className="border-b border-line">
              <Link
                ref={i === 0 ? firstLinkRef : undefined}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center font-display text-2xl text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-8">
            <Button
              href="/#contact"
              size="lg"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              Start a conversation
            </Button>
          </li>
          <li className="pt-6 text-sm text-muted">
            Or email{" "}
            <a href={`mailto:${site.email}`} className="text-link">
              {site.email}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
