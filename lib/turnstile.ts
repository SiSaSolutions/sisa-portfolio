/**
 * Cloudflare Turnstile server-side verification.
 *
 * Gated: when `TURNSTILE_SECRET_KEY` is unset (local dev / not yet provisioned)
 * verification is skipped so the form still works. When the secret IS set
 * (production) we verify the client token against Cloudflare and FAIL CLOSED on
 * anything less than an explicit success — missing/empty token, non-OK HTTP,
 * `success:false`, timeout, or network error. The secret never leaves the
 * server; only the public site key is exposed to the browser.
 */

const VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TIMEOUT_MS = 5000;

let warnedMissingSecret = false;

export type TurnstileResult = { ok: boolean; skipped: boolean };

export async function verifyTurnstile(
  token: unknown,
  ip: string | null,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (!warnedMissingSecret) {
      console.warn(
        "Turnstile not configured (TURNSTILE_SECRET_KEY unset) — verification skipped",
      );
      warnedMissingSecret = true;
    }
    return { ok: true, skipped: true };
  }

  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return { ok: false, skipped: false };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);

    const res = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: controller.signal,
    });
    if (!res.ok) return { ok: false, skipped: false };

    const data = (await res.json()) as { success?: boolean };
    return { ok: data.success === true, skipped: false };
  } catch {
    // Fail closed on timeout / network / parse errors.
    return { ok: false, skipped: false };
  } finally {
    clearTimeout(timeout);
  }
}
