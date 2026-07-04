import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock all downstream side-effect modules so no real provider is ever hit and
// so we can assert precisely when (and whether) they are called.
vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: vi.fn(async () => ({ ok: true })),
}));
vi.mock("@/lib/turnstile", () => ({
  verifyTurnstile: vi.fn(async () => ({ ok: true, skipped: true })),
}));
vi.mock("@/lib/email", () => ({
  sendOwnerNotification: vi.fn(async () => {}),
  sendClientConfirmation: vi.fn(async () => {}),
  canSendToArbitraryRecipients: vi.fn(() => false),
}));
vi.mock("@/lib/slack", () => ({
  sendSlackContactNotification: vi.fn(async () => {}),
}));

import { POST, GET, PUT, DELETE } from "@/app/api/contact/route";
import { checkRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { sendOwnerNotification, sendClientConfirmation } from "@/lib/email";
import { sendSlackContactNotification } from "@/lib/slack";

const validBody = {
  firstName: "Ada",
  lastName: "Lovelace",
  email: "ada@example.com",
  organization: "",
  interest: "business-website",
  message: "I would like a new business website with online booking and a blog.",
  company_website: "",
};

function makeRequest(
  body: unknown,
  headers: Record<string, string> = {},
): Request {
  return new Request("https://example.com/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://example.com",
      "sec-fetch-site": "same-origin",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(checkRateLimit).mockResolvedValue({ ok: true });
  vi.mocked(verifyTurnstile).mockResolvedValue({ ok: true, skipped: true });
  process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
  delete process.env.RESEND_API_KEY;
  delete process.env.SLACK_WEBHOOK_URL;
});

function expectNoProviders() {
  expect(sendOwnerNotification).not.toHaveBeenCalled();
  expect(sendClientConfirmation).not.toHaveBeenCalled();
  expect(sendSlackContactNotification).not.toHaveBeenCalled();
}

describe("POST /api/contact — request handling", () => {
  it("rejects non-POST methods with 405", async () => {
    expect((await GET()).status).toBe(405);
    expect((await PUT()).status).toBe(405);
    expect((await DELETE()).status).toBe(405);
  });

  it("rejects an unsupported content type with 415", async () => {
    const res = await POST(makeRequest(validBody, { "content-type": "text/plain" }));
    expect(res.status).toBe(415);
    expectNoProviders();
  });

  it("rejects malformed JSON with 400", async () => {
    const res = await POST(makeRequest("{ not json"));
    expect(res.status).toBe(400);
    expectNoProviders();
  });

  it("rejects an oversized body with 413", async () => {
    const res = await POST(makeRequest("x".repeat(10_001)));
    expect(res.status).toBe(413);
    expectNoProviders();
  });

  it("rejects a non-object JSON payload with 400", async () => {
    const res = await POST(makeRequest("[1,2,3]"));
    expect(res.status).toBe(400);
    expectNoProviders();
  });

  it("sets Cache-Control: no-store on responses", async () => {
    const res = await POST(makeRequest(validBody, { "content-type": "text/plain" }));
    expect(res.headers.get("cache-control")).toBe("no-store");
  });
});

describe("POST /api/contact — origin / CSRF", () => {
  it("rejects a missing origin with 403", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(validBody),
    });
    const res = await POST(req);
    expect(res.status).toBe(403);
    expectNoProviders();
  });

  it("rejects a cross-site origin with 403", async () => {
    const res = await POST(
      makeRequest(validBody, {
        origin: "https://evil.example",
        "sec-fetch-site": "cross-site",
      }),
    );
    expect(res.status).toBe(403);
    expectNoProviders();
  });
});

describe("POST /api/contact — anti-abuse controls", () => {
  it("accepts a filled honeypot silently without spending rate limit or calling providers", async () => {
    const res = await POST(makeRequest({ ...validBody, company_website: "spam" }));
    expect(res.status).toBe(200);
    expect(checkRateLimit).not.toHaveBeenCalled();
    expectNoProviders();
  });

  it("returns 429 with Retry-After when rate limited", async () => {
    vi.mocked(checkRateLimit).mockResolvedValue({ ok: false, retryAfterSeconds: 42 });
    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(429);
    expect(res.headers.get("retry-after")).toBe("42");
    expectNoProviders();
  });

  it("fails closed (403) when Turnstile verification fails", async () => {
    vi.mocked(verifyTurnstile).mockResolvedValue({ ok: false, skipped: false });
    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(403);
    expectNoProviders();
  });

  it("rejects an invalid schema with 400 and no providers", async () => {
    const res = await POST(makeRequest({ ...validBody, message: "too short" }));
    expect(res.status).toBe(400);
    expectNoProviders();
  });
});

describe("POST /api/contact — delivery", () => {
  it("returns 503 when no delivery channel is configured", async () => {
    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(503);
    expectNoProviders();
  });

  it("delivers via Slack-only when only SLACK_WEBHOOK_URL is set", async () => {
    process.env.SLACK_WEBHOOK_URL = "https://hooks.slack.test/x";
    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(200);
    expect(sendSlackContactNotification).toHaveBeenCalledOnce();
    expect(sendOwnerNotification).not.toHaveBeenCalled();
  });

  it("returns 502 and alerts Slack when the owner email fails", async () => {
    process.env.RESEND_API_KEY = "re_test";
    vi.mocked(sendOwnerNotification).mockRejectedValueOnce(new Error("provider down"));
    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(502);
    expect(sendSlackContactNotification).toHaveBeenCalledOnce();
  });

  it("returns 200 on a fully successful email delivery", async () => {
    process.env.RESEND_API_KEY = "re_test";
    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(200);
    expect(sendOwnerNotification).toHaveBeenCalledOnce();
  });
});
