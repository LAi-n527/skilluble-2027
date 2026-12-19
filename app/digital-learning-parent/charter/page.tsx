import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/Chrome";
import { SITE_URL } from "@/lib/opportunities";

export const metadata: Metadata = {
  title: "The Digital Learning Parent Charter: Seven Promises to Families",
  description: "Seven promises every Digital Learning Parent should keep: parents stay in charge, full visibility for under-16s, minutes not hours, follow the school, honest pricing, privacy by design and real-world proof.",
  alternates: { canonical: "/digital-learning-parent/charter" },
};

const PROMISES: [string, string][] = [
  ["Parents Stay in Charge", "Parents set the goals and approve the plan. A Digital Learning Parent suggests; the family decides."],
  ["Nothing Hidden for Under-16s", "Parents of children under 16 can read every conversation their child has with the AI. No private chats, no surprises."],
  ["Minutes, Not Hours", "Daily learning is 10–15 minutes with a clear finish. More is the child's choice, never a design trick to keep them on screen."],
  ["Follow the School, Never Compete With It", "Learning at home follows what the teacher is teaching this term. Teachers lead; a Digital Learning Parent supports."],
  ["Tell Families the Truth", "Honest progress (including \u201cneeds attention\u201d), honest prices shown from day one, and no paid placements dressed up as advice."],
  ["Protect Children's Data", "Collect only what is needed, never sell it, never use it for advertising, and design around the ICO's Age Appropriate Design Code."],
  ["Prove Skills Through Real Work", "Certificates are earned through real projects, challenges and competitions, and say \u201cmapped to\u201d a skills framework, never \u201caccredited by\u201d one."],
];

export default function Charter() {
  const url = `${SITE_URL}/digital-learning-parent/charter`;
  return (
    <article className="wrap section stack" style={{ gap: 36, paddingTop: 40, maxWidth: 900 }}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "The Digital Learning Parent Charter",
        description: "Seven promises every Digital Learning Parent should keep to families.",
        url,
        datePublished: "2026-12-19",
        author: { "@type": "Person", name: "Nithya Prabu", url: "https://nithyaprabu.com/" },
        publisher: { "@id": `${SITE_URL}/#org` },
        about: { "@id": `${SITE_URL}/digital-learning-parent#term` },
      }} />
      <header className="stack" style={{ gap: 16 }}>
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/digital-learning-parent">What Is a Digital Learning Parent?</Link><span aria-hidden="true">›</span><span>Charter</span></nav>
        <h1 className="h1" style={{ fontSize: "clamp(40px, 5vw, 66px)" }}>The Digital Learning Parent Charter</h1>
        <p className="lead" style={{ fontSize: 20 }}>Seven promises Skilluble makes to every family, and the standard we believe any Digital Learning Parent should be held to.</p>
      </header>
      <ol className="stack" style={{ listStyle: "none", padding: 0, margin: 0, gap: 14 }}>
        {PROMISES.map(([t, d], i) => (
          <li key={t} className="card" style={{ flexDirection: "row", gap: 20, alignItems: "flex-start", padding: 26 }}>
            <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 40, color: "var(--cobalt)", lineHeight: 1, minWidth: 36 }}>{i + 1}</span>
            <div className="stack" style={{ gap: 6 }}><h2 style={{ fontSize: 22 }}>{t}</h2><p style={{ color: "var(--ink-2)" }}>{d}</p></div>
          </li>
        ))}
      </ol>
      <p style={{ color: "var(--ink-2)" }}>Schools, organisations and other companies are welcome to quote or adopt this charter with a link back to this page.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Link href="/about" className="btn btn-dark">Our Story</Link>
        <Link href="/#join" className="btn btn-outline">Join the Waitlist</Link>
      </div>
    </article>
  );
}
