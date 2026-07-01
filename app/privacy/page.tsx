import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles the limited information collected through this website.`,
  alternates: { canonical: "/privacy" },
};

const updated = "June 2026";

export default function PrivacyPage() {
  return (
    <article className="pt-32 pb-24 md:pt-40">
      <Container className="max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back home
        </Link>

        <h1 className="display-2 mt-8 text-ink">Privacy Policy</h1>
        <p className="mt-3 text-xs font-medium uppercase tracking-wider text-faint">
          Last updated {updated}
        </p>

        <div className="mt-10 flex flex-col gap-8 text-muted">
          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold text-ink">Overview</h2>
            <p className="leading-relaxed">
              This website is a portfolio for {site.legalName}. It is designed to
              collect as little information as possible. We do not use invasive
              analytics, advertising trackers, session replay, or fingerprinting,
              and we do not set marketing cookies.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold text-ink">
              What we collect
            </h2>
            <p className="leading-relaxed">
              If you choose to contact us through the form, we collect only what
              is needed to respond to your inquiry:
            </p>
            <ul className="flex flex-col gap-1.5 pl-5 leading-relaxed [&>li]:list-disc">
              <li>Your name</li>
              <li>Your email address</li>
              <li>Your business or organization (optional)</li>
              <li>Project type and budget range</li>
              <li>The details of your message</li>
            </ul>
            <p className="leading-relaxed">
              The form currently opens your own email application with these
              details so you can send the message directly. We receive only what
              you choose to send.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold text-ink">
              What we do not collect
            </h2>
            <p className="leading-relaxed">
              We never ask for passwords, payment information, government IDs, or
              sensitive personal or health information through this site.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold text-ink">
              How your information is used
            </h2>
            <p className="leading-relaxed">
              Information you send is used solely to respond to your inquiry and
              discuss potential work. It is not sold, rented, or shared with third
              parties for marketing.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold text-ink">Security</h2>
            <p className="leading-relaxed">
              We take a security-minded approach to how this site is built and
              deployed. Details of the controls in place are documented publicly
              in the project&apos;s security policy.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold text-ink">Contact</h2>
            <p className="leading-relaxed">
              Questions about this policy? Email us at{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-ink underline underline-offset-2 hover:text-accent-text"
              >
                {site.email}
              </a>
              .
            </p>
          </section>
        </div>
      </Container>
    </article>
  );
}
