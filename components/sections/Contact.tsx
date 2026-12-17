"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Lock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { INTEREST_EVENT } from "@/components/ui/InterestLink";
import { cn } from "@/lib/cn";
import { site } from "@/data/site";
import {
  INTEREST_OPTIONS,
  contactDefaults,
  contactSchema,
  type ContactInput,
} from "@/lib/validation";

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

/** Focus order used to jump to the first invalid field after a failed submit. */
const FIELD_ORDER: (keyof ContactInput)[] = [
  "firstName",
  "lastName",
  "email",
  "organization",
  "interest",
  "message",
];

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function Contact() {
  const [values, setValues] = useState<ContactInput>(contactDefaults);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const fieldRefs = useRef<Partial<Record<keyof ContactInput, HTMLElement | null>>>(
    {},
  );
  const widgetHostRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  // Render the Turnstile widget only when a public site key is configured.
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;

    function render() {
      const ts = window.turnstile;
      if (!ts || !widgetHostRef.current || widgetIdRef.current) return;
      widgetIdRef.current = ts.render(widgetHostRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token: string) => {
          setTurnstileToken(token);
          setServerError(null);
        },
        "error-callback": () => setTurnstileToken(null),
        "expired-callback": () => setTurnstileToken(null),
        theme: "dark",
      });
    }

    if (window.turnstile) {
      render();
      return;
    }

    const SCRIPT_ID = "cf-turnstile-script";
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", render);
    return () => script?.removeEventListener("load", render);
  }, []);

  // Package links elsewhere on the page preselect the interest field.
  useEffect(() => {
    const allowed = new Set(INTEREST_OPTIONS.map((o) => o.value));
    function onInterest(e: Event) {
      const value = (e as CustomEvent<string>).detail;
      if (!allowed.has(value)) return;
      setValues((prev) => ({ ...prev, interest: value }));
      setErrors((prev) => ({ ...prev, interest: undefined }));
    }
    window.addEventListener(INTEREST_EVENT, onInterest);
    return () => window.removeEventListener(INTEREST_EVENT, onInterest);
  }, []);

  function resetTurnstile() {
    setTurnstileToken(null);
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }

  function update<K extends keyof ContactInput>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  /** Validate a single field on blur for immediate, accessible feedback. */
  function handleBlur(key: keyof ContactInput) {
    const parsed = contactSchema.safeParse(values);
    if (parsed.success) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      return;
    }
    const msg = parsed.error.flatten().fieldErrors[key]?.[0];
    setErrors((prev) => ({ ...prev, [key]: msg }));
  }

  function focusFirstInvalid(next: FieldErrors) {
    const first = FIELD_ORDER.find((k) => next[k]);
    if (first) fieldRefs.current[first]?.focus();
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
      focusFirstInvalid(next);
      return;
    }

    // If Turnstile is enabled, require a token before calling the server.
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setServerError("Please complete the verification below.");
      return;
    }

    setServerError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          ...(TURNSTILE_SITE_KEY ? { turnstileToken } : {}),
        }),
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
        resetTurnstile();
      }
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      resetTurnstile();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      data-surface="dark"
      aria-labelledby="contact-title"
      className="section-dark py-24 md:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10">
          {/* Invitation */}
          <div className="lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="display-2 mt-5 text-ink">
              Tell me about your project.
            </h2>
            <p className="lead mt-6">
              Share a little about your business and what you’d like your
              website to do. I read every message and reply personally.
            </p>
            <p className="body-copy mt-4">
              A first conversation is simply a chance to see whether we’re a
              good fit.
            </p>

            <p className="mt-8 text-sm text-muted">Prefer email?</p>
            <a
              href={`mailto:${site.email}`}
              className="text-link mt-1 inline-flex min-h-11 items-center gap-2 text-base"
            >
              {site.email}
              <ArrowUpRight size={16} aria-hidden />
            </a>

            <p className="mt-8 flex items-start gap-2.5 border-t border-line pt-6 text-sm leading-6 text-muted">
              <Lock size={15} aria-hidden className="mt-1 shrink-0" />
              <span>
                Your details are used only to reply to your inquiry. They reach
                me by email and a private notification, and are never sold or
                used for marketing. See the{" "}
                <a href="/privacy" className="text-link">
                  privacy policy
                </a>
                .
              </span>
            </p>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div>
              {submitted ? (
                <SuccessPanel
                  name={values.firstName}
                  onReset={() => {
                    setValues(contactDefaults);
                    setErrors({});
                    setSubmitted(false);
                    resetTurnstile();
                  }}
                />
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  aria-labelledby="contact-title"
                  className="relative rounded-[var(--radius-image)] border border-line bg-raised p-6 md:p-9"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Field label="First name" name="firstName" error={errors.firstName} required>
                      <input
                        ref={(el) => {
                          fieldRefs.current.firstName = el;
                        }}
                        id="firstName"
                        name="firstName"
                        type="text"
                        autoComplete="given-name"
                        value={values.firstName}
                        onChange={(e) => update("firstName", e.target.value)}
                        onBlur={() => handleBlur("firstName")}
                        aria-invalid={!!errors.firstName}
                        aria-required="true"
                        aria-describedby={errors.firstName ? "firstName-error" : undefined}
                        className={inputClass(!!errors.firstName)}
                      />
                    </Field>

                    <Field label="Last name" name="lastName" error={errors.lastName} required>
                      <input
                        ref={(el) => {
                          fieldRefs.current.lastName = el;
                        }}
                        id="lastName"
                        name="lastName"
                        type="text"
                        autoComplete="family-name"
                        value={values.lastName}
                        onChange={(e) => update("lastName", e.target.value)}
                        onBlur={() => handleBlur("lastName")}
                        aria-invalid={!!errors.lastName}
                        aria-required="true"
                        aria-describedby={errors.lastName ? "lastName-error" : undefined}
                        className={inputClass(!!errors.lastName)}
                      />
                    </Field>

                    <Field
                      label="Email"
                      name="email"
                      error={errors.email}
                      required
                      className="sm:col-span-2"
                    >
                      <input
                        ref={(el) => {
                          fieldRefs.current.email = el;
                        }}
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => update("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        aria-invalid={!!errors.email}
                        aria-required="true"
                        aria-describedby={errors.email ? "email-error" : undefined}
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
                        ref={(el) => {
                          fieldRefs.current.organization = el;
                        }}
                        id="organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={values.organization}
                        onChange={(e) => update("organization", e.target.value)}
                        onBlur={() => handleBlur("organization")}
                        aria-invalid={!!errors.organization}
                        aria-describedby={
                          errors.organization ? "organization-error" : undefined
                        }
                        className={inputClass(!!errors.organization)}
                      />
                    </Field>

                    <Field
                      label="What are you interested in?"
                      name="interest"
                      error={errors.interest}
                      required
                      className="sm:col-span-2"
                    >
                      <select
                        ref={(el) => {
                          fieldRefs.current.interest = el;
                        }}
                        id="interest"
                        name="interest"
                        value={values.interest}
                        onChange={(e) => update("interest", e.target.value)}
                        onBlur={() => handleBlur("interest")}
                        aria-invalid={!!errors.interest}
                        aria-required="true"
                        aria-describedby={errors.interest ? "interest-error" : undefined}
                        className={selectClass(!!errors.interest)}
                      >
                        <option value="" disabled>
                          Select…
                        </option>
                        {INTEREST_OPTIONS.map((o) => (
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
                        ref={(el) => {
                          fieldRefs.current.message = el;
                        }}
                        id="message"
                        name="message"
                        rows={5}
                        value={values.message}
                        onChange={(e) => update("message", e.target.value)}
                        onBlur={() => handleBlur("message")}
                        aria-invalid={!!errors.message}
                        aria-required="true"
                        aria-describedby={errors.message ? "message-error" : undefined}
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
                      onChange={(e) => update("company_website", e.target.value)}
                      className="absolute h-px w-px overflow-hidden opacity-0"
                    />
                  </div>

                  {/* Turnstile widget (renders only when a site key is configured) */}
                  {TURNSTILE_SITE_KEY ? (
                    <div ref={widgetHostRef} className="mt-6" />
                  ) : null}

                  {/* Accessible submit-failure announcements */}
                  <div aria-live="assertive" aria-atomic="true">
                    {serverError ? (
                      <p role="alert" className="mt-6 text-sm leading-6 text-error">
                        {serverError} You can also email me directly at{" "}
                        <a
                          href={`mailto:${site.email}`}
                          className="underline underline-offset-2 hover:text-ink"
                        >
                          {site.email}
                        </a>
                        .
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-muted">
                      <span aria-hidden className="text-error">*</span> Required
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
            </div>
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
  const headingRef = useRef<HTMLHeadingElement>(null);
  // The submit button disappears on success; move focus to the confirmation.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div
      role="status"
      className="flex flex-col items-start gap-5 rounded-[var(--radius-image)] border border-success bg-raised p-8 md:p-10"
    >
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-success text-success">
        <Check size={22} aria-hidden />
      </span>
      <div>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="display-3 text-ink focus:outline-none"
        >
          Thanks{name ? `, ${name.trim().split(/\s+/)[0]}` : ""}.
        </h3>
        <p className="body-copy mt-2 max-w-md">
          Your message is on its way. I read every inquiry and will reply
          personally. If you think of something else, you can email me at{" "}
          <a href={`mailto:${site.email}`} className="text-link">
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
        className="flex items-baseline gap-2 text-sm font-medium text-ink"
      >
        {label}
        {optional ? (
          <span className="text-sm font-normal text-muted">(optional)</span>
        ) : null}
        {required ? (
          <span aria-hidden className="text-error">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} role="alert" className="text-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(hasError: boolean): string {
  // Focus uses the surface's focus token: border plus a 2px ring.
  return cn(
    "min-h-11 w-full rounded-[var(--radius-control)] border bg-sunken px-3.5 py-2.5 text-base text-ink placeholder:text-muted transition-[border-color,box-shadow] duration-200 focus:outline-none focus-visible:border-focus focus-visible:[box-shadow:0_0_0_2px_var(--color-focus)] focus:border-focus focus:[box-shadow:0_0_0_2px_var(--color-focus)]",
    hasError ? "border-error" : "border-line-strong hover:border-ink",
  );
}

function selectClass(hasError: boolean): string {
  // Keep the native dropdown affordance for clarity and accessibility.
  return cn(inputClass(hasError), "pr-9");
}
