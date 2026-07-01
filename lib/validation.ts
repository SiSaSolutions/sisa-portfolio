import { z } from "zod";
import type { SelectOption } from "@/types";

/**
 * Shared contact-form schema.
 *
 * This is the single source of truth for validation and is imported by BOTH
 * the client form and the (future) server route handler. The client copy
 * improves UX; the server copy is the real trust boundary — client validation
 * is never sufficient on its own.
 */

export const PROJECT_TYPES: SelectOption[] = [
  { value: "new-website", label: "New website" },
  { value: "redesign", label: "Website redesign" },
  { value: "landing-page", label: "Landing page" },
  { value: "web-app", label: "Web application / internal tool" },
  { value: "integration", label: "Integration or automation" },
  { value: "consulting", label: "Technical consulting" },
  { value: "tech-services", label: "Technology services (PC / hardware)" },
  { value: "other", label: "Something else" },
];

export const BUDGET_RANGES: SelectOption[] = [
  { value: "under-2k", label: "Under $2,000" },
  { value: "2k-5k", label: "$2,000 – $5,000" },
  { value: "5k-10k", label: "$5,000 – $10,000" },
  { value: "10k-plus", label: "$10,000+" },
  { value: "not-sure", label: "Not sure yet" },
];

const projectTypeValues = PROJECT_TYPES.map((o) => o.value) as [
  string,
  ...string[],
];
const budgetValues = BUDGET_RANGES.map((o) => o.value) as [string, ...string[]];

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "That name is too long."),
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
    .max(120, "That is too long.")
    .optional()
    .or(z.literal("")),
  projectType: z.enum(projectTypeValues, {
    message: "Please choose a project type.",
  }),
  budget: z.enum(budgetValues, {
    message: "Please choose a budget range.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail (at least 10 characters).")
    .max(3000, "Please keep your message under 3000 characters."),
  /**
   * Honeypot. Real users never see or fill this; bots often do.
   * Must be empty to pass validation.
   */
  company_website: z
    .string()
    .max(0, "Unexpected value.")
    .optional()
    .or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const contactDefaults: ContactInput = {
  name: "",
  email: "",
  organization: "",
  projectType: "" as ContactInput["projectType"],
  budget: "" as ContactInput["budget"],
  message: "",
  company_website: "",
};
