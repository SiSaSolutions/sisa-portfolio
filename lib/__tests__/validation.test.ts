import { describe, it, expect } from "vitest";
import { contactSchema, INTEREST_OPTIONS } from "@/lib/validation";

const valid = {
  firstName: "Ada",
  lastName: "Lovelace",
  email: "ada@example.com",
  organization: "Analytical Engines",
  interest: "business-website",
  message: "I would like a new business website with online booking and a blog.",
  company_website: "",
};

function parse(overrides: Record<string, unknown>) {
  return contactSchema.safeParse({ ...valid, ...overrides });
}

describe("contactSchema", () => {
  it("accepts a well-formed submission", () => {
    const r = contactSchema.safeParse(valid);
    expect(r.success).toBe(true);
  });

  it("rejects an empty submission", () => {
    expect(contactSchema.safeParse({}).success).toBe(false);
  });

  it("rejects a one-character first name", () => {
    expect(parse({ firstName: "A" }).success).toBe(false);
  });

  it("rejects a one-character last name", () => {
    expect(parse({ lastName: "B" }).success).toBe(false);
  });

  it("rejects an invalid email", () => {
    expect(parse({ email: "not-an-email" }).success).toBe(false);
  });

  it("trims and lowercases email with surrounding spaces", () => {
    const r = parse({ email: "  Ada@Example.COM  " });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.email).toBe("ada@example.com");
  });

  it("rejects an invalid interest option", () => {
    expect(parse({ interest: "hacking" }).success).toBe(false);
  });

  it("rejects a missing (empty) interest option", () => {
    expect(parse({ interest: "" }).success).toBe(false);
  });

  it("rejects the retired local technology support option", () => {
    expect(parse({ interest: "local-tech-support" }).success).toBe(false);
  });

  it("accepts every configured interest value", () => {
    for (const opt of INTEREST_OPTIONS) {
      expect(parse({ interest: opt.value }).success).toBe(true);
    }
  });

  it("rejects a whitespace-only message", () => {
    expect(parse({ message: "                     " }).success).toBe(false);
  });

  it("rejects an under-20-character message", () => {
    expect(parse({ message: "too short" }).success).toBe(false);
  });

  it("rejects overlong text fields", () => {
    expect(parse({ firstName: "a".repeat(51) }).success).toBe(false);
    expect(parse({ message: "a".repeat(2001) }).success).toBe(false);
    expect(parse({ email: `${"a".repeat(250)}@x.com` }).success).toBe(false);
  });

  it("rejects control characters in a name", () => {
    expect(parse({ firstName: `Ada${String.fromCharCode(0)}` }).success).toBe(false);
  });

  it("rejects control characters in the message", () => {
    expect(parse({ message: `Hello there world${String.fromCharCode(7)} enough text` }).success).toBe(
      false,
    );
  });

  it("allows newlines and tabs in the message", () => {
    const r = parse({ message: "Line one here\n\tLine two, indented and long." });
    expect(r.success).toBe(true);
  });

  it("rejects a name with no letters", () => {
    expect(parse({ firstName: "--" }).success).toBe(false);
  });

  it("rejects unknown extra fields (strict)", () => {
    expect(parse({ role: "admin" }).success).toBe(false);
  });

  it("rejects a filled honeypot", () => {
    expect(parse({ company_website: "http://spam.example" }).success).toBe(false);
  });
});
