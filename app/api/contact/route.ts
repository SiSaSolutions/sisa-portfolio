import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { contactSchema } from "@/lib/validation";
import { isAllowedOrigin } from "@/lib/origin";
import { getClientIp } from "@/lib/client-ip";
import { checkRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  sendOwnerNotification,
  sendClientConfirmation,
  canSendToArbitraryRecipients,
} from "@/lib/email";
import { sendSlackContactNotification } from "@/lib/slack";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Contact API — the server-side trust boundary for the contact form.
 *
 * Pipeline (providers fire ONLY after every control passes):
 *   1. origin / CSRF        → 403
 *   2. content-type         → 415
 *   3. declared body size   → 413
 *   4. actual body size     → 413
 *   5. JSON parse           → 400
 *   6. honeypot             → 200 (silent, no provider)
 *   7. rate limit           → 429 (+ Retry-After)
 *   8. Turnstile (gated)    → 403 fail-closed
 *   9. Zod (strict)         → 400
 *  10. deliver: Resend email (+ gated confirmation) + Slack
 *
 * Errors returned to the client are always generic. Operational failures are
 * logged with a request id and a short code only — never body, email, message,
 * token, or secrets.
 */

const MAX_BODY_BYTES = 10_000;

function reply(
  body: unknown,
  status: number,
  extraHeaders?: Record<string, string>,
): NextResponse {
  return NextResponse.json(body as object, {
    status,
    headers: { "Cache-Control": "no-store", ...extraHeaders },
  });
}

function methodNotAllowed(): NextResponse {
  return reply({ ok: false }, 405, { Allow: "POST" });
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;

export async function POST(request: Request): Promise<NextResponse> {
  const requestId = randomUUID();
  try {
    // 1. Origin / CSRF — reject cross-site posts.
    if (!isAllowedOrigin(request)) {
      return reply({ ok: false }, 403);
    }

    // 2. Only accept JSON.
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return reply({ ok: false }, 415);
    }

    // 3. Reject obviously oversized payloads before reading the body.
    const declaredLength = Number(request.headers.get("content-length"));
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return reply({ ok: false }, 413);
    }

    // 4. Enforce the cap even if content-length was omitted or lied about.
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return reply({ ok: false }, 413);
    }

    // 5. Safe JSON parse; reject arrays / primitives (must be a plain object).
    let payload: unknown;
    try {
      payload = JSON.parse(raw);
    } catch {
      return reply({ ok: false }, 400);
    }
    if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
      return reply({ ok: false }, 400);
    }

    const { turnstileToken, ...fields } = payload as Record<string, unknown>;

    // 6. Honeypot → accept silently, do nothing (no rate-limit spend, no provider).
    if (fields.company_website) {
      return reply({ ok: true }, 200);
    }

    // 7. Rate limit on the trusted client IP.
    const ip = getClientIp(request) ?? "unknown";
    const limit = await checkRateLimit(ip);
    if (!limit.ok) {
      return reply(
        { ok: false, error: "Too many attempts. Please wait a few minutes and try again." },
        429,
        limit.retryAfterSeconds
          ? { "Retry-After": String(limit.retryAfterSeconds) }
          : undefined,
      );
    }

    // 8. Turnstile — gated; fails closed when a secret is configured.
    const turnstile = await verifyTurnstile(turnstileToken, ip);
    if (!turnstile.ok) {
      return reply(
        { ok: false, error: "Verification failed. Please try again." },
        403,
      );
    }

    // 9. Server-side validation — the real trust boundary. Generic error only.
    const parsed = contactSchema.safeParse(fields);
    if (!parsed.success) {
      return reply({ ok: false, error: "Invalid submission." }, 400);
    }

    const data = parsed.data;

    // 10. Delivery.
    const hasResend = !!process.env.RESEND_API_KEY;
    const hasSlack = !!process.env.SLACK_WEBHOOK_URL;

    if (!hasResend && !hasSlack) {
      console.warn(`[contact ${requestId}] no delivery channel configured`);
      return reply({ ok: false, error: "Contact form is not enabled yet." }, 503);
    }

    // Slack-only setup (e.g. before a verified email domain exists).
    if (!hasResend) {
      await sendSlackContactNotification("new_inquiry", data);
      return reply({ ok: true }, 200);
    }

    let ownerFailed = false;
    let ownerErrorReason: string | undefined;
    try {
      await sendOwnerNotification(data);
    } catch (err) {
      ownerFailed = true;
      ownerErrorReason =
        err instanceof Error ? err.message : "unknown error";
      console.error(`[contact ${requestId}] owner_email_failed`);
    }

    const clientTask: Promise<unknown> = canSendToArbitraryRecipients()
      ? sendClientConfirmation(data).catch(() =>
          console.error(`[contact ${requestId}] client_confirmation_failed`),
        )
      : Promise.resolve();

    const slackTask = sendSlackContactNotification(
      ownerFailed ? "owner_email_failed" : "new_inquiry",
      data,
      ownerFailed ? ownerErrorReason : undefined,
    );

    await Promise.allSettled([clientTask, slackTask]);

    if (ownerFailed) {
      return reply(
        {
          ok: false,
          error: "We couldn't deliver your message. Please try again shortly.",
        },
        502,
      );
    }

    return reply({ ok: true }, 200);
  } catch {
    // No raw error object logged — code + id only.
    console.error(`[contact ${requestId}] unexpected_error`);
    return reply({ ok: false }, 500);
  }
}
