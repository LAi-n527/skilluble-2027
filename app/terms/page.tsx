import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" }, robots: { index: false } };

// DRAFT: review before launch.
export default function Terms() {
  return (
    <article className="wrap section stack" style={{ gap: 16, maxWidth: 820 }}>
      <p className="pill pill-coral" style={{ alignSelf: "flex-start" }}>Draft · not yet in force</p>
      <h1 className="h2">Terms of Use</h1>
      <p>skilluble.com is run by Lurnable Ltd. By using the site you agree to these terms.</p>
      <h2 style={{ fontSize: 24 }}>The Skills Directory</h2>
      <p>We check each listing against the organiser&apos;s own website and show the date we last checked. Organisers can change dates and rules at any time, so always confirm with them before entering. We are not responsible for third-party competitions, events or websites.</p>
      <h2 style={{ fontSize: 24 }}>The Waitlist</h2>
      <p>Joining the waitlist is free and does not commit you to buying anything. The Family Plan price shown (£9.99 a month per family) is our planned launch price; we will confirm it before you are asked to pay.</p>
      <h2 style={{ fontSize: 24 }}>Contact</h2>
      <p>hello@skilluble.com</p>
    </article>
  );
}
