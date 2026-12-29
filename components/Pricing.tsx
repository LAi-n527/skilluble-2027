import Link from "next/link";

export function PricingSection() {
  return (
    <section id="pricing" className="wrap section stack" style={{ gap: 36 }}>
      <div className="stack" style={{ gap: 12, maxWidth: 760 }}>
        <span className="eyebrow">Pricing</span>
        <h2 className="h2">Simple, Honest Pricing</h2>
        <p className="lead">The Skills Directory is free for everyone. Daily learning comes with the Family Plan, coming soon.</p>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }}>
        <div className="card" style={{ padding: 32, gap: 18, borderRadius: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}><h3 style={{ fontSize: 26 }}>Skills Directory</h3><span className="pill pill-lime">Free</span></div>
          <p style={{ fontFamily: "var(--display)", fontSize: 48, fontWeight: 800 }}>£0</p>
          <ul className="stack" style={{ margin: 0, paddingLeft: 20, gap: 8, color: "var(--ink-2)" }}>
            <li>UK competitions, clubs &amp; programmes for ages 11–16</li>
            <li>Dates checked against official sites</li>
            <li>Closing Soon reminders</li>
            <li>No sign-up needed to browse</li>
          </ul>
          <Link href="/skills-directory" className="btn btn-outline" style={{ marginTop: "auto" }}>Explore the Directory</Link>
        </div>
        <div className="card dark" style={{ padding: 32, gap: 18, borderRadius: 28, border: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}><h3 style={{ fontSize: 26 }}>Family Plan</h3><span className="pill pill-coral">Coming Soon</span></div>
          <p style={{ fontFamily: "var(--display)", fontSize: 48, fontWeight: 800 }}>£9.99<span className="muted" style={{ fontFamily: "var(--body)", fontSize: 18, fontWeight: 500 }}> / month per family</span></p>
          <ul className="stack muted" style={{ margin: 0, paddingLeft: 20, gap: 8 }}>
            <li>Daily 10–15 minute lessons from your school&apos;s plan</li>
            <li>Ask Atri, with every chat visible to you for under-16s</li>
            <li>Sunday summary &amp; a plan that adapts to school reports</li>
            <li>Life skills, challenges &amp; certificates</li>
            <li>Everything in the free Skills Directory</li>
          </ul>
          <Link href="/#join" className="btn btn-lime" style={{ marginTop: "auto" }}>Join the Waitlist</Link>
        </div>
      </div>
    </section>
  );
}
