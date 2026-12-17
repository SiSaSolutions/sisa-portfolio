import { describe, expect, it } from "vitest";
import { graph, stalePointers, testsFor, tierOf } from "../context.mjs";

describe("context script", () => {
  it("finds tests that reach a module through importers", () => {
    const { rev } = graph();
    expect(rev.get("lib/validation.ts")).toContain("app/api/contact/route.ts");
    expect(testsFor("lib/validation.ts", rev)).toContain(
      "app/api/contact/__tests__/route.test.ts",
    );
  });

  it("assigns risk tiers by path", () => {
    expect(tierOf("app/api/contact/route.ts")).toBe("high");
    expect(tierOf("components/sections/Hero.tsx")).toBe("medium");
    expect(tierOf("data/projects.ts")).toBe("low");
  });

  it("reports stale paths and scripts, and accepts live ones", () => {
    const files = ["components/sections/Contact.tsx", "data/projects.ts"];
    const doc = "See `Contact.tsx`, `data/`, `lib/gone.ts`. Run `npm run lint` and `npm run nope`.";
    expect(stalePointers(doc, files, { lint: "eslint" })).toEqual([
      "path lib/gone.ts",
      "script nope",
    ]);
  });
});
