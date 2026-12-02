import { describe, expect, it } from "vitest";
import { looksAutomated, waitlistSchema } from "@/lib/waitlist";
import { plannedModules } from "@/lib/roadmap";

const base = { fullName: "Alex Morgan", email: "Alex@Example.com", elapsedMs: 5000 };
describe("Waitlist", () => {
  it("requires only full name and email", () => {
    const r = waitlistSchema.parse(base);
    expect(r.email).toBe("alex@example.com");
    expect(r.earlyTester).toBe(false);
    expect(r.company).toBeUndefined();
  });
  it("rejects missing name or invalid email", () => {
    expect(waitlistSchema.safeParse({ ...base, fullName: " " }).success).toBe(false);
    expect(waitlistSchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
  });
  it("only accepts the listed interests", () => {
    expect(waitlistSchema.safeParse({ ...base, interest: "AI agents" }).success).toBe(true);
    expect(waitlistSchema.safeParse({ ...base, interest: "Crypto" }).success).toBe(false);
  });
  it("flags honeypot and instant submissions as automated", () => {
    expect(looksAutomated({ website: "x", elapsedMs: 9000 })).toBe(true);
    expect(looksAutomated({ elapsedMs: 500 })).toBe(true);
    expect(looksAutomated({ elapsedMs: 9000 })).toBe(false);
  });
  it("lists the eight planned modules", () => {
    expect(plannedModules.map((m) => m.name)).toEqual([
      "Lerafy Discover", "AI Skills Passport", "AI Playground", "Workflow Studio",
      "Lerafy Company Brain", "Lerafy Guard", "Lerafy Intelligence", "Lerafy Exchange",
    ]);
  });
});
