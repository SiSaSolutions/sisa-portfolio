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

const updated = "December 2026";

/*
 * Keep this page in step with the contact pipeline:
 * components/sections/Contact.tsx → app/api/contact/route.ts → lib/email.ts,
 * lib/slack.ts, lib/rate-limit.ts, lib/turnstile.ts.
 */
export default function PrivacyPage() {
  return (
    <>
      <section data-surface="dark" className="section-dark pt-28 pb-14 md:pt-36 md:pb-20">
        <Container className="max-w-3xl">
          <Link
            href="/"
            className="text-link inline-flex min-h-11 items-center gap-2 text-sm"
          >
            <ArrowLeft size={16} aria-hidden />
            Back home
          </Link>
          <h1 className="display-2 mt-8 text-ink">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted">Last updated {updated}</p>
        </Container>
      </section>

      <article data-surface="light" className="py-16 md:py-24">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-10 text-base leading-7 text-muted">
            <section className="flex flex-col gap-3">
              <h2 className="display-3 text-ink">Overview</h2>
              <p>
                This website is the portfolio of {site.legalName}. It is built
                to collect as little information as possible. It does not use
                analytics, advertising trackers, session replay or
                fingerprinting, and it does not set marketing cookies.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="display-3 text-ink">What the contact form collects</h2>
              <p>If you send an inquiry, the form collects only what is needed to reply:</p>
              <ul className="flex flex-col gap-1.5 pl-5 [&>li]:list-disc">
                <li>Your first and last name</li>
                <li>Your email address</li>
                <li>Your business or organization (optional)</li>
                <li>What you are interested in</li>
                <li>Your message</li>
              </ul>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="display-3 text-ink">How your inquiry is delivered</h2>
              <p>
                Your inquiry is sent to my inbox by email through Resend, and a
                private notification with the same details is posted to my
                Slack workspace so I don’t miss it. You may also receive a
                confirmation email.
              </p>
              <p>
                To prevent spam and abuse, the form may check your submission
                with Cloudflare Turnstile and uses your IP address to limit
                repeated submissions over a short window. These checks are
                not used for tracking or marketing.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="display-3 text-ink">What is never collected</h2>
              <p>
                This site never asks for passwords, payment information,
                government IDs, or health or other sensitive personal
                information.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="display-3 text-ink">How information is used</h2>
              <p>
                Information you send is used only to respond to your inquiry and
                discuss potential work. It is not sold, rented or shared with
                anyone for marketing.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="display-3 text-ink">Questions</h2>
              <p>
                Questions about this policy? Email{" "}
                <a href={`mailto:${site.email}`} className="text-link">
                  {site.email}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </article>
    </>
  );
}
