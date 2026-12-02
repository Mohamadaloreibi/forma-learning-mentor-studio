import { z } from "zod";

export const waitlistInterests = [
  "AI learning and employee development",
  "AI mentoring",
  "AI agents",
  "Workflow automation",
  "Responsible AI adoption",
  "Exploring Lerafy",
] as const;
export const companySizes = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"] as const;
/** Submissions faster than this after the form opens are treated as automated. */
export const MIN_FILL_MS = 2500;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

export const waitlistSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name.").max(100),
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(254),
  company: optionalText(120),
  jobRole: optionalText(120),
  companySize: z.enum(companySizes).optional(),
  interest: z.enum(waitlistInterests).optional(),
  earlyTester: z.boolean().default(false),
  /** Honeypot: hidden from people, must stay empty. */
  website: z.string().max(0, "Spam check failed.").optional(),
  elapsedMs: z.number().int().min(0),
});
export type WaitlistInput = z.input<typeof waitlistSchema>;

export function looksAutomated(input: { website?: string | undefined; elapsedMs: number }) {
  return Boolean(input.website) || input.elapsedMs < MIN_FILL_MS;
}
