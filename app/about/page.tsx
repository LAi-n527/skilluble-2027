import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/Chrome";
import { SITE_URL } from "@/lib/opportunities";

export const metadata: Metadata = {
  title: "About Skilluble: Every Child Deserves a Digital Learning Parent",
  description: "Skilluble is building the Digital Learning Parent for UK families. Founded by Nithya Prabu, education adviser since 2005, and part of Lurnable Ltd.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <article className="wrap section stack" style={{ gap: 32, paddingTop: 40, maxWidth: 900 }}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        url: `${SITE_URL}/about`,
        mainEntity: { "@id": `${SITE_URL}/#org` },
      }} />
      <header className="stack" style={{ gap: 16 }}>
        <span className="eyebrow">About Skilluble</span>
        <h1 className="h1" style={{ fontSize: "clamp(40px, 5vw, 66px)" }}>Every Child Deserves a Digital Learning Parent</h1>
        <p className="lead" style={{ fontSize: 20 }}>Skilluble is building the <Link href="/digital-learning-parent">Digital Learning Parent</Link>: a daily companion that follows a child&apos;s school plan and keeps parents informed and in charge.</p>
      </header>
      <section className="stack" style={{ gap: 14 }}>
        <h2 className="h2" style={{ fontSize: 32 }}>Our Mission</h2>
        <p style={{ color: "var(--ink-2)", fontSize: 18 }}>To give every family the steady, informed support at home that helps a child keep up, get ahead and grow the skills school timetables can&apos;t fit in, whatever the parents&apos; time, money or own schooling.</p>
      </section>
      <section className="stack" style={{ gap: 14 }}>
        <h2 className="h2" style={{ fontSize: 32 }}>Who&apos;s Behind It</h2>
        <p style={{ color: "var(--ink-2)", fontSize: 18 }}>
          Skilluble was founded by <a href="https://nithyaprabu.com/" rel="noopener">Nithya Prabu</a>, a parent and education adviser who has guided students and families across the UK, India, the UAE, the US, Singapore and Australia since 2005. She has spoken at more than 50 institutions and is the author of 13 books on education, personal growth and children&apos;s literature.
        </p>
        <p style={{ color: "var(--ink-2)", fontSize: 18 }}>Skilluble is part of Lurnable Ltd, which helps young people make education and career decisions that fit who they are.</p>
      </section>
      <section className="stack" style={{ gap: 14 }}>
        <h2 className="h2" style={{ fontSize: 32 }}>What We Promise</h2>
        <p style={{ color: "var(--ink-2)", fontSize: 18 }}>Parents stay in charge, nothing is hidden for under-16s, learning takes minutes not hours, and prices are honest from day one. Read all seven promises in the Digital Learning Parent Charter.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Link href="/digital-learning-parent/charter" className="btn btn-dark">Read the Charter</Link>
          <Link href="/#join" className="btn btn-outline">Join the Waitlist</Link>
        </div>
      </section>
    </article>
  );
}
