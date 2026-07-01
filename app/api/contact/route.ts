import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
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
 * Pipeline: same-origin (CSRF) → content-type → size cap → in-memory rate
 * limit → Zod parse → honeypot → email delivery (Resend) + Slack. Email/Slack
 * are best-effort; if the owner email fails, a Slack alert is raised so the
 * lead is not lost. Turnstile is intentionally not wired yet (see SECURITY.md).
 *
 * Any method other than POST is rejected by the framework with 405.
 */

const MAX_BODY_BYTES = 10_000;

// Best-effort per-IP throttle. In-memory, so on serverless it only throttles
// within a single warm instance — a first line of defense, not real abuse
// protection (persistent rate limiting is a documented future add).
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_ENTRIES = 10_000;

type RateRecord = { count: number; resetTime: number };
const rateLimitMap = new Map<string, RateRecord>();

function pruneRateLimitMap(now: number) {
  if (rateLimitMap.size < RATE_LIMIT_MAX_ENTRIES) return;
  for (const [key, record] of rateLimitMap) {
    if (now > record.resetTime) rateLimitMap.delete(key);
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  pruneRateLimitMap(now);
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (record.count >= RATE_LIMIT_MAX) return true;
  record.count++;
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Reject submissions that do not originate from this site. */
function isSameOrigin(request: Request): boolean {
  const host = request.headers.get("host");
  if (!host) return false;
  const candidate =
    request.headers.get("origin") || request.headers.get("referer");
  if (!candidate) return false;
  try {
    return new URL(candidate).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    // Same-origin check — reject cross-site form posts.
    if (!isSameOrigin(request)) {
      return NextResponse.json({ ok: false }, { status: 403 });
    }

    // Only accept JSON payloads.
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json({ ok: false }, { status: 415 });
    }

    // Reject obviously oversized payloads before reading the body.
    const declaredLength = Number(request.headers.get("content-length"));
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false }, { status: 413 });
    }

    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again shortly." },
        { status: 429 },
      );
    }

    // Enforce the size cap even if content-length was omitted or lied about.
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

    const data = parsed.data;

    // Honeypot tripped → accept silently and do nothing.
    if (data.company_website) {
      return NextResponse.json({ ok: true });
    }

    const hasResend = !!process.env.RESEND_API_KEY;
    const hasSlack = !!process.env.SLACK_WEBHOOK_URL;

    // No delivery channel configured → tell the visitor to email directly
    // rather than silently accepting a lead that goes nowhere.
    if (!hasResend && !hasSlack) {
      console.warn(
        "Contact form: no delivery channel configured (RESEND_API_KEY / SLACK_WEBHOOK_URL)",
      );
      return NextResponse.json(
        { ok: false, error: "Contact form is not enabled yet." },
        { status: 503 },
      );
    }

    // Slack-only setup (e.g. before a verified email domain exists): capture
    // the lead via Slack and report success.
    if (!hasResend) {
      await sendSlackContactNotification("new_inquiry", data);
      return NextResponse.json({ ok: true });
    }

    let ownerFailed = false;
    let ownerErrorReason: string | undefined;
    try {
      await sendOwnerNotification(data);
      console.log("Email [ownerNotification] sent");
    } catch (err) {
      ownerFailed = true;
      ownerErrorReason =
        err instanceof Error ? err.message : String(err ?? "unknown error");
      console.error("Email [ownerNotification] failed:", err);
    }

    // Client confirmation + Slack are best-effort and run in parallel.
    const clientTask: Promise<unknown> = canSendToArbitraryRecipients()
      ? sendClientConfirmation(data).then(
          () => console.log("Email [clientConfirmation] sent"),
          (err: unknown) =>
            console.error("Email [clientConfirmation] failed:", err),
        )
      : Promise.resolve();

    const slackTask = sendSlackContactNotification(
      ownerFailed ? "owner_email_failed" : "new_inquiry",
      data,
      ownerFailed ? ownerErrorReason : undefined,
    );

    await Promise.allSettled([clientTask, slackTask]);

    if (ownerFailed) {
      return NextResponse.json(
        {
          ok: false,
          error: "We couldn't deliver your message. Please try again shortly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
