import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Mark } from "@/components/brand/Mark";
import { nav, site, socials } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    // Midnight bookend — one plane lighter than the contact section above it
    <footer className="section-dark border-t border-line bg-surface">
      <Container className="py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-ink">
              <Mark size={22} className="text-accent-text" />
              {site.name}
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {site.description}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-6 inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-accent-text"
            >
              <span className="link-underline">{site.email}</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-faint">
              Explore
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-faint">
              Elsewhere
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                    {item.href.startsWith("http") ? (
                      <ArrowUpRight size={13} />
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divider-motif mt-16" aria-hidden>
          <Mark size={16} />
        </div>

        <div className="mt-8 flex flex-col gap-4 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <Mark size={13} className="text-accent-text" />
              Built with Next.js
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
