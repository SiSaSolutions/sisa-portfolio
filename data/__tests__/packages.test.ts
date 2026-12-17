import { describe, it, expect } from "vitest";
import { packages } from "@/data/packages";
import { siteCare } from "@/data/services";
import { contactSchema, INTEREST_OPTIONS } from "@/lib/validation";

describe("service calls to action", () => {
  const offers = [
    ...packages.map((p) => ({ name: p.name, interest: p.interest })),
    { name: siteCare.name, interest: siteCare.interest },
  ];
  const footnoteLinks = packages.flatMap((p) =>
    p.footnoteLink ? [{ name: p.name, interest: p.footnoteLink.interest }] : [],
  );

  it.each(footnoteLinks)("$name footnote link preselects a valid interest", ({ interest }) => {
    expect(contactSchema.shape.interest.safeParse(interest).success).toBe(true);
  });

  it.each(offers)("$name preselects a valid contact-form interest", ({ interest }) => {
    expect(INTEREST_OPTIONS.map((o) => o.value)).toContain(interest);
    const r = contactSchema.shape.interest.safeParse(interest);
    expect(r.success).toBe(true);
  });

  it.each(offers)("$name is labelled the same in the contact form", ({ name, interest }) => {
    expect(INTEREST_OPTIONS.find((o) => o.value === interest)?.label).toBe(name);
  });
});
