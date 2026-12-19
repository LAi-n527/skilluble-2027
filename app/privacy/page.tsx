import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Notice", alternates: { canonical: "/privacy" }, robots: { index: false } };

// DRAFT: review with a privacy adviser before the waitlist goes live. Remove `robots.index: false` once approved.
export default function Privacy() {
  return (
    <article className="wrap section stack" style={{ gap: 16, maxWidth: 820 }}>
      <p className="pill pill-coral" style={{ alignSelf: "flex-start" }}>Draft · not yet in force</p>
      <h1 className="h2">Privacy Notice</h1>
      <p>Skilluble is run by Lurnable Ltd, a company registered in England &amp; Wales [COMPANY NUMBER], which is the data controller for information collected on skilluble.com. Contact: hello@skilluble.com.</p>
      <h2 style={{ fontSize: 24 }}>What We Collect on the Waitlist</h2>
      <p>Your name, email address, your child&apos;s school year, optionally their school, the date you joined, and which link brought you to us (campaign tags). We do not collect your child&apos;s name on the waitlist.</p>
      <h2 style={{ fontSize: 24 }}>Why &amp; on What Basis</h2>
      <p>To email you about Skilluble&apos;s launch, based on your consent. You can withdraw consent at any time by replying &ldquo;unsubscribe&rdquo; or emailing us.</p>
      <h2 style={{ fontSize: 24 }}>Who Processes It</h2>
      <p>Supabase (database hosting), SendGrid (email delivery) and Vercel (website hosting), acting on our instructions. [CONFIRM HOSTING REGIONS &amp; TRANSFER SAFEGUARDS]</p>
      <h2 style={{ fontSize: 24 }}>How Long We Keep It</h2>
      <p>Until you unsubscribe, or 24 months after you join if Skilluble has not launched to you by then. [CONFIRM]</p>
      <h2 style={{ fontSize: 24 }}>Your Rights</h2>
      <p>Under UK GDPR you can ask to see, correct or delete your data, or object to how we use it. If you&apos;re unhappy with how we handle it, you can complain to the Information Commissioner&apos;s Office (ico.org.uk).</p>
      <p className="muted">The Family Plan will involve children&apos;s data and will have its own, fuller notice, designed around the ICO&apos;s Age Appropriate Design Code, before it opens.</p>
    </article>
  );
}
