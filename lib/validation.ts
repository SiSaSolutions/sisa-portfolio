import { z } from "zod";
import type { SelectOption } from "@/types";

/**
 * Shared contact-form schema.
 *
 * Single source of truth for validation, imported by BOTH the client form and
 * the server route. The client copy improves UX; the SERVER copy is the real
 * trust boundary — client validation is never sufficient on its own.
 *
 * The Turnstile token is intentionally NOT part of this schema: it is handled
 * separately in the route so this object can stay `.strict()` (unknown keys
 * rejected) for the human-entered fields.
 */

// The site's CSP forbids eval. Zod v4 otherwise probes `new Function` to decide
// whether to JIT-compile parsers; the probe is caught, but the browser still
// reports a CSP violation. Interpreted parsing is plenty fast for one form.
z.config({ jitless: true });

export const INTEREST_OPTIONS: SelectOption[] = [
  { value: "landing-page", label: "One-Page Website" },
  { value: "business-website", label: "Business Website" },
  { value: "site-care", label: "Site Care" },
  { value: "custom-project", label: "Custom Project" },
  { value: "not-sure", label: "Not sure yet" },
];

const interestValues = INTEREST_OPTIONS.map((o) => o.value) as [
  string,
  ...string[],
];

/**
 * Reject C0/C1 control characters. Single-line fields forbid all of them;
 * the message field additionally allows tab (9) and newline (10). This blocks
 * header/log injection and terminal-escape tricks without restricting
 * legitimate Unicode text. Implemented as a code-point scan so no raw control
 * characters ever appear in this source file.
 */
function hasControlChar(value: string, allowTabNewline: boolean): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (allowTabNewline && (code === 9 || code === 10)) continue;
    if (code <= 0x1f || (code >= 0x7f && code <= 0x9f)) return true;
  }
  return false;
}

const noControlChars = (v: string) => !hasControlChar(v, false);
const noControlCharsMultiline = (v: string) => !hasControlChar(v, true);
/** Require at least one Unicode letter — catches "  ", "--", "123" as names. */
const hasLetter = (v: string) => /\p{L}/u.test(v);

/** A required human name: trimmed, 2–50 chars, no control chars, has a letter. */
function nameField(label: string) {
  return z
    .string()
    .trim()
    .min(2, `Please enter your ${label}.`)
    .max(50, `That ${label} is too long.`)
    .refine(noControlChars, `That ${label} contains invalid characters.`)
    .refine(hasLetter, `Please enter a valid ${label}.`);
}

export const contactSchema = z
  .object({
    firstName: nameField("first name"),
    lastName: nameField("last name"),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, "Please enter your email.")
      .max(254, "That email is too long.")
      .email("Please enter a valid email address."),
    organization: z
      .string()
      .trim()
      .max(100, "That is too long.")
      .refine(noControlChars, "That contains invalid characters.")
      .optional()
      .or(z.literal("")),
    interest: z.enum(interestValues, {
      message: "Please choose what you're interested in.",
    }),
    message: z
      .string()
      .trim()
      .min(20, "Please add a little more detail (at least 20 characters).")
      .max(2000, "Please keep your message under 2000 characters.")
      .refine(
        noControlCharsMultiline,
        "Your message contains invalid characters.",
      ),
    /**
     * Honeypot. Real users never see or fill this; bots often do.
     * Must be empty to pass validation.
     */
    company_website: z
      .string()
      .max(0, "Unexpected value.")
      .optional()
      .or(z.literal("")),
  })
  .strict();

export type ContactInput = z.infer<typeof contactSchema>;

export const contactDefaults: ContactInput = {
  firstName: "",
  lastName: "",
  email: "",
  organization: "",
  interest: "" as ContactInput["interest"],
  message: "",
  company_website: "",
};
