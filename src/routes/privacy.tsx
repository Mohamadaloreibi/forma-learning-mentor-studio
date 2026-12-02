import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/components/public/waitlist";
import { publicHead } from "@/components/public/metadata";
export const Route = createFileRoute("/privacy")({
  head: () => publicHead("Privacy policy — Lerafy", "How Lerafy stores and uses the details you share on its pre-launch website and waitlist.", "/privacy", false),
  component: PrivacyPage,
});
