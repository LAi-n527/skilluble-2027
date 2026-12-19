import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/Chrome";
import { SITE_URL } from "@/lib/opportunities";

export const metadata: Metadata = {
  title: "What Is a Digital Learning Parent? The Skilluble Definition",
  description:
    "A Digital Learning Parent is a companion that follows your child's school plan, practises with them for 10–15 minutes a day, and keeps you, the real parent, informed and in charge.",
  alternates: { canonical: "/digital-learning-parent" },
};

const DEFINITION =
  "A Digital Learning Parent is a companion that follows a child's school plan, practises with them for a few minutes each day, builds life skills, and keeps the real parent informed and in charge.";

const FAQS: [string, string][] = [
  ["Is a Digital Learning Parent the same as digital parenting?", "No. Digital parenting usually means how parents guide their children's life online: screen time, safety settings and healthy habits. A Digital Learning Parent is a learning companion that works alongside you on your child's education. The two fit together well."],
  ["Does a Digital Learning Parent replace parents or teachers?", "Never. A Digital Learning Parent follows what the teacher is teaching and reports to the parent. Decisions stay with the family, and teaching stays with the school."],
  ["Isn't this just more screen time?", "It is deliberately small: 10–15 minutes a day, with a clear finish. Children can choose to keep going, but the design aims for steady habits, not hours on a device."],
  ["Who is Skilluble's Digital Learning Parent for?", "UK families with children in Years 7–11. We are starting with Years 7 and 8."],
];

export default function DigitalParent() {
  const url = `${SITE_URL}/digital-learning-parent`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": `${url}#term`,
        name: "Digital Learning Parent",
        alternateName: "Digital Parent",
        description: DEFINITION,
        inDefinedTermSet: { "@type": "DefinedTermSet", name: "Skilluble Glossary", url },
        url,
      },
      {
        "@type": "Article",
        headline: "What Is a Digital Learning Parent?",
        description: DEFINITION,
        url,
        datePublished: "2026-12-19",
        dateModified: "2026-12-19",
        author: { "@type": "Person", name: "Nithya Prabu", url: "https://nithyaprabu.com/" },
        publisher: { "@id": `${SITE_URL}/#org` },
        about: { "@id": `${url}#term` },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };

  return (
    <article className="wrap section stack" style={{ gap: 40, paddingTop: 40, maxWidth: 900 }}>
      <JsonLd data={jsonLd} />
      <header className="stack" style={{ gap: 16 }}>
        <span className="eyebrow">Our Vision</span>
        <h1 className="h1" style={{ fontSize: "clamp(40px, 5vw, 66px)" }}>What Is a Digital Learning Parent?</h1>
        <p className="lead" style={{ fontSize: 21, maxWidth: 760 }}><strong>{DEFINITION}</strong></p>
        <p style={{ color: "var(--ink-2)", fontSize: 18 }}>
          Most parents of secondary-school children want the same two things: to know how their child is really doing, and to help without becoming a nag or a second teacher. A Digital Learning Parent does the daily bit for you, and tells you what you need to know.
        </p>
      </header>

      <section className="stack" style={{ gap: 18 }}>
        <h2 className="h2" style={{ fontSize: 34 }}>What a Digital Learning Parent Does</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {[
            ["Knows the School Plan", "It follows what your child's school teaches each term, so practice at home matches the classroom."],
            ["Shows Up Every Day", "It sets 10–15 minutes of learning a day, the way a parent might sit down for homework."],
            ["Answers Questions", "It explains things patiently, any time, and notices where your child keeps getting stuck."],
            ["Grows Life Skills", "It brings in money, enterprise and real challenges, shaped around your family's goals."],
            ["Keeps You in the Loop", "It sends a weekly summary: on track, ahead, or needs attention."],
            ["Lets You Decide", "You set the goals and change the plan. It never decides for you."],
          ].map(([t, d]) => (
            <div key={t} className="card"><h3 style={{ fontSize: 20 }}>{t}</h3><p style={{ color: "var(--ink-2)" }}>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="stack" style={{ gap: 18 }}>
        <h2 className="h2" style={{ fontSize: 34 }}>What a Digital Learning Parent Is Not</h2>
        <div className="facts" style={{ gridTemplateColumns: "minmax(160px, max-content) 1fr" }}>
          <dt>Not a replacement</dt><dd>It backs parents up and follows teachers. Parenting and teaching stay human.</dd>
          <dt>Not a screen babysitter</dt><dd>Sessions are short and have a clear end. The goal is a habit, not hours online.</dd>
          <dt>Not a secret-keeper</dt><dd>For children under 16, parents can read every conversation with Skilluble&apos;s AI guide, Atri.</dd>
          <dt>Not &ldquo;digital parenting&rdquo;</dt><dd>
            Digital parenting usually means guiding children&apos;s life online. For that, we recommend{" "}
            <a href="https://parentzone.org.uk/Parenting" rel="noopener">Parent Zone</a>. A Digital Learning Parent is about learning.
          </dd>
        </div>
      </section>

      <section className="stack" style={{ gap: 14 }}>
        <h2 className="h2" style={{ fontSize: 34 }}>Why Every Child Deserves a Digital Learning Parent</h2>
        <p style={{ color: "var(--ink-2)", fontSize: 18 }}>
          Some children have a parent with the time and know-how to sit with them every evening, track every topic and find every competition. Many don&apos;t, through no fault of their own: long shifts, several children, or subjects that changed since we were at school. A Digital Learning Parent makes that steady, informed support available to every family, for less than the cost of one hour of tutoring a month.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Link href="/digital-learning-parent/charter" className="btn btn-dark">Read the Digital Learning Parent Charter</Link>
          <Link href="/#join" className="btn btn-outline">Join the Waitlist</Link>
        </div>
      </section>

      <section className="faq">
        <h2 className="h2" style={{ fontSize: 34, marginBottom: 12 }}>Common Questions</h2>
        {FAQS.map(([q, a]) => (<details key={q}><summary>{q}</summary><p>{a}</p></details>))}
      </section>
    </article>
  );
}
