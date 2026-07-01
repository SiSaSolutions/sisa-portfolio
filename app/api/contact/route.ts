import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

/**
 * Contact API — INERT by design.
 *
 * This route is the server-side trust boundary for the contact form. It is NOT
 * yet wired to email delivery: `DELIVERY_ENABLED` stays `false` until the
 * controls listed below are implemented and verified (see SECURITY.md). The
 * live form currently hands off to the visitor's mail client instead.
 *
 * Any method other than POST is rejected by the framework with 405.
 */

const MAX_BODY_BYTES = 10_000;

// Do NOT flip to true until Turnstile verification, persistent rate limiting,
// and secure email delivery are implemented and tested.
const DELIVERY_ENABLED: boolean = false;

/** Reject submissions that do not originate from this site. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  // Only accept JSON payloads.
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ ok: false }, { status: 415 });
  }

  // Same-origin check — reject cross-site form posts.
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  // Enforce a small payload size limit.
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Server-side validation is the real trust boundary (never trust the client).
  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    // Generic, public-safe error only. No field detail, stack, or provider info.
    return NextResponse.json(
      { ok: false, error: "Invalid submission." },
      { status: 400 },
    );
  }

  // Honeypot tripped → accept silently and do nothing.
  if (parsed.data.company_website) {
    return NextResponse.json({ ok: true });
  }

  // DEFERRED — required before enabling delivery (see SECURITY.md):
  //  1. Verify the Cloudflare Turnstile token server-side.
  //  2. Enforce persistent, serverless-safe rate limiting (by IP + identifier).
  //  3. Send email via provider with safely escaped content;
  //     log only minimal, sanitized diagnostics — never full submissions.
  if (!DELIVERY_ENABLED) {
    return NextResponse.json(
      { ok: false, error: "Contact form is not enabled yet." },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
