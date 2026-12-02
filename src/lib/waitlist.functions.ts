import { createServerFn } from "@tanstack/react-start";
import { looksAutomated, waitlistSchema } from "./waitlist";

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => waitlistSchema.parse(input))
  .handler(async ({ data }) => {
    // Public insert-only endpoint: never read back or return stored details.
    if (looksAutomated(data)) throw new Error("Please try again in a moment.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("waitlist_signups").insert({
      full_name: data.fullName,
      email: data.email,
      company: data.company ?? null,
      job_role: data.jobRole ?? null,
      company_size: data.companySize ?? null,
      interest: data.interest ?? null,
      early_tester: data.earlyTester,
    });
    if (error?.code === "23505") return { status: "already" as const };
    if (error) throw new Error("You could not be added right now. Please try again.");
    return { status: "joined" as const };
  });
