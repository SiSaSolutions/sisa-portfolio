import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section
      data-surface="dark"
      className="section-dark flex min-h-[80vh] items-center pt-28 pb-24"
    >
      <Container className="flex max-w-xl flex-col items-start gap-6">
        <p className="eyebrow">Page not found</p>
        <h1 className="display-2 text-ink">This page went missing.</h1>
        <p className="lead">
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <div className="flex flex-wrap gap-x-7 gap-y-2">
          <Link
            href="/#work"
            className="text-link inline-flex min-h-11 items-center gap-2 font-medium"
          >
            See the work
            <ArrowRight size={16} aria-hidden />
          </Link>
          <Link
            href="/#contact"
            className="text-link inline-flex min-h-11 items-center gap-2 font-medium"
          >
            Start a conversation
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
