"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Lock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { site, socials } from "@/data/site";
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  contactDefaults,
  contactSchema,
  type ContactInput,
} from "@/lib/validation";

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function Contact() {
  const [values, setValues] = useState<ContactInput>(contactDefaults);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  function update<K extends keyof ContactInput>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    // Honeypot: real users never fill this. Silently accept and stop.
    if (values.company_website) {
      setSubmitted(true);
      return;
    }

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      const next: FieldErrors = {};
      (Object.keys(flat) as (keyof ContactInput)[]).forEach((key) => {
        const msg = flat[key]?.[0];
        if (msg) next[key] = msg;
      });
      setErrors(next);
      return;
    }

    // Submit to the server route, which is the real trust boundary and handles
    // delivery (email + Slack). See app/api/contact/route.ts.
    setServerError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        let msg = "Something went wrong. Please try again in a moment.";
        try {
          const json = (await res.json()) as { error?: string };
          if (json?.error) msg = json.error;
        } catch {
          /* keep generic message */
        }
        setServerError(msg);
      }
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section-dark py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Invitation */}
          <div className="lg:col-span-5">
            <Reveal className="flex flex-col gap-6">
              <span className="eyebrow">Contact</span>
              <h2 className="display-2 text-balance text-ink">
                Have a project in mind? Let&apos;s talk.
              </h2>
              <p className="text-lg leading-relaxed text-muted text-pretty">
                Tell me a little about your business and what you&apos;re trying
                to build. I read every message and reply personally.
              </p>
              <p className="text-base leading-relaxed text-muted text-pretty">
                Full-stack websites, web applications, and digital experiences
                — from first conversation through launch.
              </p>

              <a
                href={`mailto:${site.email}`}
                className="inline-flex w-fit items-center gap-2 text-base text-ink transition-colors hover:text-accent-text"
              >
                {site.email}
                <ArrowUpRight size={16} />
              </a>

              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {socials
                  .filter((s) => s.href.startsWith("http"))
                  .map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                      >
                        {s.label}
                        <ArrowUpRight size={13} />
                      </a>
                    </li>
                  ))}
              </ul>

              <p className="flex items-start gap-2 text-xs leading-relaxed text-faint">
                <Lock size={14} className="mt-0.5 shrink-0" />
                <span>
                  Your details are used only to respond to your inquiry. Nothing
                  is stored or shared. See our{" "}
                  <a
                    href="/privacy"
                    className="underline underline-offset-2 hover:text-muted"
                  >
                    privacy policy
                  </a>
                  .
                </span>
              </p>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              {submitted ? (
                <SuccessPanel
                  name={values.name}
                  onReset={() => {
                    setValues(contactDefaults);
                    setErrors({});
                    setSubmitted(false);
                  }}
                />
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="relative rounded-[var(--radius-lg)] border border-line bg-surface/40 p-6 md:p-8"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field
                      label="Name"
                      name="name"
                      error={errors.name}
                      required
                    >
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => update("name", e.target.value)}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={inputClass(!!errors.name)}
                      />
                    </Field>

                    <Field
                      label="Email"
                      name="email"
                      error={errors.email}
                      required
                    >
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => update("email", e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        className={inputClass(!!errors.email)}
                      />
                    </Field>

                    <Field
                      label="Business or organization"
                      name="organization"
                      error={errors.organization}
                      optional
                      className="sm:col-span-2"
                    >
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={values.organization}
                        onChange={(e) => update("organization", e.target.value)}
                        aria-invalid={!!errors.organization}
                        aria-describedby={
                          errors.organization ? "organization-error" : undefined
                        }
                        className={inputClass(!!errors.organization)}
                      />
                    </Field>

                    <Field
                      label="Project type"
                      name="projectType"
                      error={errors.projectType}
                      required
                    >
                      <select
                        id="projectType"
                        name="projectType"
                        value={values.projectType}
                        onChange={(e) => update("projectType", e.target.value)}
                        aria-invalid={!!errors.projectType}
                        aria-describedby={
                          errors.projectType ? "projectType-error" : undefined
                        }
                        className={selectClass(!!errors.projectType)}
                      >
                        <option value="" disabled>
                          Select…
                        </option>
                        {PROJECT_TYPES.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field
                      label="Budget range"
                      name="budget"
                      error={errors.budget}
                      required
                    >
                      <select
                        id="budget"
                        name="budget"
                        value={values.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        aria-invalid={!!errors.budget}
                        aria-describedby={
                          errors.budget ? "budget-error" : undefined
                        }
                        className={selectClass(!!errors.budget)}
                      >
                        <option value="" disabled>
                          Select…
                        </option>
                        {BUDGET_RANGES.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field
                      label="Project details"
                      name="message"
                      error={errors.message}
                      required
                      className="sm:col-span-2"
                    >
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={values.message}
                        onChange={(e) => update("message", e.target.value)}
                        aria-invalid={!!errors.message}
                        aria-describedby={
                          errors.message ? "message-error" : undefined
                        }
                        className={cn(inputClass(!!errors.message), "resize-y")}
                        placeholder="What are you looking to build, and what does success look like?"
                      />
                    </Field>
                  </div>

                  {/* Honeypot — hidden from humans, left in DOM for bots */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 -z-10 h-px w-px overflow-hidden opacity-0"
                  >
                    <label
                      htmlFor="company_website"
                      className="absolute h-px w-px overflow-hidden whitespace-nowrap opacity-0"
                    >
                      Company website (leave blank)
                    </label>
                    <input
                      id="company_website"
                      name="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.company_website}
                      onChange={(e) =>
                        update("company_website", e.target.value)
                      }
                      className="absolute h-px w-px overflow-hidden opacity-0"
                    />
                  </div>

                  {serverError ? (
                    <p
                      role="alert"
                      className="mt-6 text-sm text-accent-text"
                    >
                      {serverError} You can also email me directly at{" "}
                      <a
                        href={`mailto:${site.email}`}
                        className="underline underline-offset-2"
                      >
                        {site.email}
                      </a>
                      .
                    </p>
                  ) : null}

                  <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-faint">
                      Prefer email? Reach me directly at {site.email}.
                    </p>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full sm:w-auto"
                      disabled={submitting}
                      aria-busy={submitting}
                    >
                      {submitting ? "Sending…" : "Send inquiry"}
                      {submitting ? null : <ArrowUpRight size={16} />}
                    </Button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SuccessPanel({
  name,
  onReset,
}: {
  name: string;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-5 rounded-[var(--radius-lg)] border border-accent/30 bg-accent/5 p-8 md:p-10">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-ink">
        <Check size={22} />
      </span>
      <div>
        <h3 className="font-display text-2xl font-medium text-ink">
          Thanks{name ? `, ${name.split(" ")[0]}` : ""}.
        </h3>
        <p className="mt-2 max-w-md text-muted">
          Your message is on its way — I read every inquiry and will reply
          personally, usually within a day or two. Prefer email? Reach me any time
          at{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-ink underline underline-offset-2 hover:text-accent-text"
          >
            {site.email}
          </a>
          .
        </p>
      </div>
      <Button variant="secondary" onClick={onReset}>
        Send another
      </Button>
    </div>
  );
}

function Field({
  label,
  name,
  error,
  required,
  optional,
  className,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={name}
        className="flex items-center gap-2 text-sm font-medium text-ink"
      >
        {label}
        {optional ? (
          <span className="text-xs font-normal text-faint">optional</span>
        ) : null}
        {required ? <span className="text-accent-text">*</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} role="alert" className="text-xs text-accent-text">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(hasError: boolean): string {
  return cn(
    "w-full rounded-[var(--radius-md)] border bg-base px-3.5 py-2.5 text-sm text-ink placeholder:text-faint transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    hasError ? "border-accent/60" : "border-line-strong hover:border-line",
  );
}

function selectClass(hasError: boolean): string {
  // Keep the native dropdown affordance for clarity and accessibility.
  return cn(inputClass(hasError), "pr-9");
}
