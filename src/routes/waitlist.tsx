import { createFileRoute } from "@tanstack/react-router";
import { WaitlistPage } from "@/components/public/waitlist";
import { publicHead } from "@/components/public/metadata";
export const Route = createFileRoute("/waitlist")({
  head: () => publicHead("Join the waitlist — Lerafy", "Join the Lerafy waitlist and help shape the future of AI learning, intelligent agents, and everyday work.", "/waitlist", false),
  component: WaitlistPage,
});
