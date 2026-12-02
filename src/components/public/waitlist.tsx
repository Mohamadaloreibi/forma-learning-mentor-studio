import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { companySizes, waitlistInterests, waitlistSchema } from "@/lib/waitlist";
import { joinWaitlist } from "@/lib/waitlist.functions";

export function WaitlistPage() {
  const opened = useRef(Date.now());
  const join = useServerFn(joinWaitlist);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [done, setDone] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "");
    const parsed = waitlistSchema.safeParse({
      fullName: text("fullName"),
      email: text("email"),
      company: text("company"),
      jobRole: text("jobRole"),
      companySize: text("companySize") || undefined,
      interest: text("interest") || undefined,
      earlyTester: f.get("earlyTester") === "on",
      website: text("website"),
      elapsedMs: Date.now() - opened.current,
    });
    if (!parsed.success) {
      setStatus(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setPending(true);
    setStatus("");
    try {
      const res = await join({ data: parsed.data });
      setDone(true);
      setStatus(
        res.status === "already"
          ? "This email is already on the Lerafy waitlist — no need to sign up again."
          : "You’re on the list. Your details have been saved for the Lerafy team.",
      );
    } catch {
      setStatus("You could not be added right now. Your details are still here; please try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <section className="public-contact public-waitlist">
      <div>
        <span className="public-status">
          <i /> Currently in development
        </span>
        <span className="public-kicker">WAITLIST / PRE-LAUNCH</span>
        <h1>
          Be part of
          <br />
          what’s <em>next.</em>
        </h1>
        <p>
          Join the Lerafy waitlist and help shape the future of AI learning, intelligent agents,
          and everyday work.
        </p>
        <div className="contact-note">
          <span className="public-badge">YOUR PRIVACY</span>
          <p>
            We only use your details to share Lerafy updates and early-access invitations. They
            are stored privately and never sold. Read our{" "}
            <Link to="/privacy">privacy policy</Link>.
          </p>
        </div>
      </div>
      <form onSubmit={submit} noValidate={false}>
        <label htmlFor="wl-name">Full name</label>
        <Input id="wl-name" name="fullName" required maxLength={100} autoComplete="name" disabled={pending || done} />
        <label htmlFor="wl-email">Email address</label>
        <Input id="wl-email" name="email" type="email" required maxLength={254} autoComplete="email" disabled={pending || done} />
        <label htmlFor="wl-company">Company name (optional)</label>
        <Input id="wl-company" name="company" maxLength={120} autoComplete="organization" disabled={pending || done} />
        <label htmlFor="wl-role">Job role (optional)</label>
        <Input id="wl-role" name="jobRole" maxLength={120} autoComplete="organization-title" disabled={pending || done} />
        <label htmlFor="wl-size">Company size (optional)</label>
        <select id="wl-size" name="companySize" className="waitlist-select" defaultValue="" disabled={pending || done}>
          <option value="">Select company size</option>
          {companySizes.map((s) => (
            <option key={s} value={s}>
              {s} people
            </option>
          ))}
        </select>
        <label htmlFor="wl-interest">Primary area of interest (optional)</label>
        <select id="wl-interest" name="interest" className="waitlist-select" defaultValue="" disabled={pending || done}>
          <option value="">Select an area</option>
          {waitlistInterests.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div className="waitlist-honeypot" aria-hidden="true">
          <label htmlFor="wl-website">Website</label>
          <input id="wl-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="waitlist-check">
          <input type="checkbox" name="earlyTester" disabled={pending || done} />
          I’m interested in becoming an early product tester.
        </label>
        <p className="waitlist-privacy">
          By joining, you agree to our <Link to="/privacy">privacy policy</Link>.
        </p>
        <Button type="submit" className="public-primary" disabled={pending || done}>
          <Send />
          {pending ? "Joining…" : "Join the waitlist"}
        </Button>
        {status && (
          <p role="status" className="contact-result">
            {status}
          </p>
        )}
      </form>
    </section>
  );
}

export function PrivacyPage() {
  return (
    <section className="public-page-lead privacy-page">
      <span className="public-kicker">PRIVACY / PRE-LAUNCH</span>
      <h1>Privacy policy</h1>
      <p>How Lerafy handles the details you share on this website during pre-launch.</p>
      <div className="privacy-body">
        <h2>What we collect</h2>
        <p>
          When you join the waitlist or send an enquiry, we store the details you enter: your name,
          email address, and any optional information such as company, role, company size, area of
          interest, and whether you would like to test early versions.
        </p>
        <h2>How we use it</h2>
        <p>
          Only to contact you about Lerafy’s development, early access, and your enquiry. We do not
          sell your details or use them for unrelated advertising.
        </p>
        <h2>The interactive demo</h2>
        <p>
          The demo workspace uses fictional data. What you type there stays in your browser session
          and is not saved by us.
        </p>
        <h2>Your choices</h2>
        <p>
          You can ask us to update or delete your details at any time through the{" "}
          <Link to="/contact">contact page</Link>.
        </p>
      </div>
    </section>
  );
}
