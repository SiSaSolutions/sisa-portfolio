import { Resend } from "resend";
import { INTEREST_OPTIONS, type ContactInput } from "@/lib/validation";

/**
 * Transactional email for the contact form (Resend).
 *
 * `sendOwnerNotification()` delivers the inquiry to the business inbox with the
 * visitor's address as Reply-To, so replying goes straight back to them.
 * `sendClientConfirmation()` sends the visitor a short acknowledgement, and only
 * fires when the sender is a verified domain (not the Resend sandbox) — see
 * `canSendToArbitraryRecipients()`. Both are best-effort at the call site.
 */

function getResendClient(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not configured");
  return new Resend(key);
}

/**
 * The Resend sandbox sender (`onboarding@resend.dev`) can only email the
 * account owner. Only send visitor-facing confirmations once a real verified
 * domain is configured — or when explicitly forced for local testing.
 */
export function canSendToArbitraryRecipients(): boolean {
  if (process.env.FORCE_CLIENT_CONFIRMATION === "true") return true;
  const from = process.env.CONTACT_FROM_EMAIL ?? "";
  return from.length > 0 && !from.includes("resend.dev");
}

/**
 * Email headers (Subject, From, To, Reply-To) must never contain CR/LF, or an
 * attacker could inject additional headers. The schema constrains these fields,
 * but we strip defensively.
 */
function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/** Escape untrusted values before interpolating into the HTML email body. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function labelFor(
  options: { value: string; label: string }[],
  value: string,
): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

function ownerHtml(data: ContactInput): string {
  const fullName = `${data.firstName} ${data.lastName}`;
  const rows: [string, string][] = [
    ["Name", fullName],
    ["Email", data.email],
    ["Business", data.organization?.trim() || "—"],
    ["Interest", labelFor(INTEREST_OPTIONS, data.interest)],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:6px 16px 6px 0;color:#5d6575;font-size:13px;white-space:nowrap;vertical-align:top;">${escapeHtml(
            label,
          )}</td>
          <td style="padding:6px 0;color:#141d2b;font-size:14px;">${escapeHtml(
            value,
          )}</td>
        </tr>`,
    )
    .join("");

  const messageHtml = escapeHtml(data.message).replace(/\n/g, "<br />");

  return `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;background:#f4f2ec;padding:24px;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e1ddd1;border-radius:16px;padding:28px;">
      <p style="margin:0 0 4px;color:#8f4e2a;font-size:12px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;">New project inquiry</p>
      <h1 style="margin:0 0 20px;color:#141d2b;font-size:20px;">${escapeHtml(
        fullName,
      )} got in touch</h1>
      <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">${rowsHtml}</table>
      <p style="margin:0 0 6px;color:#5d6575;font-size:13px;font-weight:600;">Message</p>
      <p style="margin:0;color:#141d2b;font-size:14px;line-height:1.6;">${messageHtml}</p>
    </div>
  </div>`;
}

function clientHtml(data: ContactInput): string {
  const firstName = data.firstName.trim() || "there";
  return `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;background:#f4f2ec;padding:24px;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e1ddd1;border-radius:16px;padding:28px;">
      <h1 style="margin:0 0 12px;color:#141d2b;font-size:20px;">Thanks, ${escapeHtml(
        firstName,
      )}.</h1>
      <p style="margin:0 0 12px;color:#4c5566;font-size:15px;line-height:1.6;">
        I received your message and will reply personally, usually within a day or two.
      </p>
      <p style="margin:0;color:#4c5566;font-size:15px;line-height:1.6;">
        — SiSa
      </p>
    </div>
  </div>`;
}

export async function sendOwnerNotification(data: ContactInput): Promise<void> {
  const resend = getResendClient();
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!from) throw new Error("CONTACT_FROM_EMAIL is not configured");
  if (!to) throw new Error("CONTACT_TO_EMAIL is not configured");

  const result = await resend.emails.send({
    from: sanitizeHeaderValue(from),
    to: sanitizeHeaderValue(to),
    replyTo: sanitizeHeaderValue(data.email),
    subject: sanitizeHeaderValue(
      `New project inquiry — ${data.firstName} ${data.lastName}`,
    ),
    html: ownerHtml(data),
  });
  if (result.error) throw new Error(result.error.message);
}

export async function sendClientConfirmation(
  data: ContactInput,
): Promise<void> {
  const resend = getResendClient();
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!from) throw new Error("CONTACT_FROM_EMAIL is not configured");

  const result = await resend.emails.send({
    from: sanitizeHeaderValue(from),
    to: sanitizeHeaderValue(data.email),
    // Route replies to the real inbox, not the send-only sender identity.
    replyTo: sanitizeHeaderValue(to ?? from),
    subject: "Thanks for reaching out — SiSa",
    html: clientHtml(data),
  });
  if (result.error) throw new Error(result.error.message);
}
