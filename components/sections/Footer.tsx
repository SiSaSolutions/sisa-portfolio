import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Mark } from "@/components/brand/Mark";
import { nav, site, socials } from "@/data/site";

/** Midnight footer — continues the Contact surface to close the story. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-surface="dark" className="section-dark border-t border-line">
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 font-display text-2xl text-ink"
            >
              <Mark size={22} className="text-link" />
              {site.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              {site.ownerName} · {site.professionalTitle}. Websites for local
              businesses and independent professionals.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="text-link mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm"
            >
              {site.email}
              <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <h2 className="text-sm font-semibold text-ink">Explore</h2>
            <ul className="mt-3 flex flex-col">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-ink">Elsewhere</h2>
            <ul className="mt-3 flex flex-col">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                    <ArrowUpRight size={13} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex min-h-10 items-center text-sm text-muted transition-colors hover:text-ink"
                >
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-line pt-6 text-sm text-muted">
          &copy; {year} {site.legalName}
        </p>
      </Container>
    </footer>
  );
}
