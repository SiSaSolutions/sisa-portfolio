import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center pt-32 pb-24">
      <Container className="flex max-w-xl flex-col items-start gap-6">
        <span className="eyebrow">404</span>
        <h1 className="display-2 text-balance text-ink">
          This page went missing.
        </h1>
        <p className="text-lg leading-relaxed text-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-text"
        >
          <ArrowLeft size={16} />
          Back home
        </Link>
      </Container>
    </section>
  );
}
