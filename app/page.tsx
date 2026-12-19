import Link from "next/link";
import { JsonLd } from "@/components/Chrome";
import { OpportunityCard } from "@/components/OpportunityCard";
import { WaitlistForm } from "@/components/WaitlistForm";
import { PricingSection } from "@/components/Pricing";
import { closingSoon, getAll, SITE_URL } from "@/lib/opportunities";

export const revalidate = 86400; // rebuild daily so "Closing Soon" stays current

const FAQS: [string, string][] = [
  ["What is Skilluble?", "Skilluble is the Digital Learning Parent for UK families with children in Years 7–11: a companion that turns your child's school term plan into 10–15 minute daily lessons, adds life skills like budgeting and enterprise, lists UK competitions, and sends you a Sunday summary of how they are doing."],
  ["Is this another homework app?", "No. Skilluble follows what your child is actually learning at school this term, adds life skills your family cares about, and gives you a clear weekly view. It complements school rather than repeating it."],
  ["What if we join halfway through the year?", "That is fine. We ask a few questions about where your child is now, run a short check-in, and build a catch-up plan from there."],
  ["How does Atri keep my child safe?", "Atri, Skilluble's AI guide, is built for young learners and stays on learning topics. For under-16s, every conversation is visible to you."],
  ["How much does Skilluble cost?", "The Skills Directory is free. The Family Plan, with daily lessons, Atri and the Sunday summary, will cost £9.99 a month per family. It is coming soon: join the waitlist and we will tell you the moment it opens."],
  ["Which year groups is it for?", "We are starting with Years 7 and 8 and expanding up to Year 11. The Skills Directory covers ages 11–16 from day one."],
];

export default function Home() {
  const soon = closingSoon().slice(0, 4);
  const count = getAll().length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: "Skilluble",
        url: `${SITE_URL}/`,
        description: "The Digital Learning Parent for UK families with children in Years 7–11.",
        slogan: "The Digital Learning Parent",
        parentOrganization: { "@type": "Organization", name: "Lurnable Ltd", url: "https://lurnable.app/" },
        founder: { "@type": "Person", name: "Nithya Prabu", url: "https://nithyaprabu.com/" },
      },
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: "Skilluble", publisher: { "@id": `${SITE_URL}/#org` } },
      {
        "@type": "SoftwareApplication",
        name: "Skilluble",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web, iOS, Android (installable web app)",
        audience: { "@type": "EducationalAudience", educationalRole: "parent" },
        offers: [
          { "@type": "Offer", name: "Skills Directory", price: "0", priceCurrency: "GBP" },
          {
            "@type": "Offer",
            name: "Family Plan",
            price: "9.99",
            priceCurrency: "GBP",
            availability: "https://schema.org/PreOrder",
            priceSpecification: { "@type": "UnitPriceSpecification", price: "9.99", priceCurrency: "GBP", unitCode: "MON" },
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="wrap split" style={{ padding: "48px 24px 140px" }}>
        <div className="main stack" style={{ gap: 24 }}>
          <span className="pill pill-lime" style={{ alignSelf: "flex-start", fontSize: 14 }}>The Digital Learning Parent · UK Years 7–11</span>
          <h1 className="h1">
            <span className="line">Ten Minutes a Day.</span>
            <span className="line">A&nbsp;Clear View of How Your Child Is Really Doing.</span>
          </h1>
          <p className="lead" style={{ fontSize: 20 }}>
            Skilluble turns your child&apos;s school term plan into short daily lessons, real-world skills &amp; competitions — and every Sunday tells you whether they&apos;re on track, ahead, or need a gentle nudge.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link href="#join" className="btn btn-primary" style={{ fontSize: 17, padding: "18px 28px" }}>Join the Waitlist · It&apos;s Free</Link>
            <Link href="/skills-directory" className="btn btn-outline" style={{ fontSize: 17, padding: "16px 26px" }}>Explore the Free Skills Directory</Link>
          </div>
          <p className="muted" style={{ fontSize: 14, fontWeight: 500 }}>Skills Directory free · Family Plan £9.99/month, coming soon · Built in the UK by Lurnable</p>
        </div>
        <div className="side" style={{ display: "flex", justifyContent: "center", position: "relative" }} aria-hidden="true">
          <div style={{ width: 300, background: "var(--navy)", borderRadius: 40, padding: 14, boxShadow: "0 30px 60px rgba(20,28,58,.25)" }}>
            <div className="stack" style={{ background: "var(--paper)", borderRadius: 28, padding: "22px 18px", gap: 14 }}>
              <p className="muted" style={{ fontSize: 13, fontWeight: 600 }}>Tuesday · Year 8</p>
              <h3 style={{ fontSize: 24 }}>Morning, Maya. Today&apos;s 12 minutes:</h3>
              <div className="card" style={{ padding: 14, gap: 4, borderRadius: 16 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--cobalt)" }}>MATHS · FROM YOUR SCHOOL PLAN</span>
                <strong>Ratio &amp; Proportion</strong>
                <span className="muted" style={{ fontSize: 13 }}>5 questions · 6 min</span>
              </div>
              <div className="card" style={{ padding: 14, gap: 4, borderRadius: 16 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#8a4a1f" }}>LIFE SKILL · MONEY</span>
                <strong>Plan a £20 Weekend Budget</strong>
                <span className="muted" style={{ fontSize: 13 }}>1 challenge · 6 min</span>
              </div>
              <span className="btn btn-lime">Start Today&apos;s Lesson</span>
            </div>
          </div>
          <div className="stack" style={{ position: "absolute", left: 0, bottom: -112, width: 230, background: "#fff", borderRadius: 18, padding: 16, gap: 8, boxShadow: "0 16px 40px rgba(20,28,58,.18)" }}>
            <span className="muted" style={{ fontSize: 12, fontWeight: 700 }}>YOUR SUNDAY SUMMARY</span>
            {[["Maths", "Ahead", "pill-lime"], ["Science", "On Track", "pill-blue"], ["French", "Needs a Nudge", "pill-coral"]].map(([s, v, c]) => (
              <span key={s} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 600 }}>
                <span>{s}</span><span className={`pill ${c}`} style={{ padding: "2px 8px", borderRadius: 6 }}>{v}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="dark">
        <div className="wrap section stack" style={{ gap: 40 }}>
          <h2 className="h2" style={{ maxWidth: 820, fontSize: "clamp(32px, 3.6vw, 48px)" }}>School Reports Come Three Times a Year. You Shouldn&apos;t Have to Wait That Long.</h2>
          <div className="grid">
            {[
              ["\u201cHow Was School?\u201d \u201cFine.\u201d", "You rarely know what they covered this week, let alone whether it stuck."],
              ["Gaps Grow Quietly", "A shaky topic in October turns into a lower set by spring. Small, daily practice catches it early."],
              ["Life Skills Aren\u2019t on the Timetable", "Money, budgeting and enterprise matter for life, yet barely fit into the school week."],
            ].map(([t, d]) => (
              <div key={t} className="stack" style={{ border: "1px solid #343d66", borderRadius: 20, padding: 26, gap: 10 }}>
                <h3 style={{ fontSize: 22, color: "var(--lime)" }}>{t}</h3>
                <p className="muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="wrap section stack" style={{ gap: 44 }}>
        <div className="stack" style={{ gap: 12, maxWidth: 760 }}>
          <span className="eyebrow">How It Works</span>
          <h2 className="h2">Your Digital Learning Parent: Teacher, Coach &amp; Cheerleader in One</h2>
          <p className="lead">New to the idea? <Link href="/digital-learning-parent">Read what a Digital Learning Parent is, and isn&apos;t</Link>.</p>
        </div>
        <ol className="grid" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {[
            ["Add Their School Plan", "Each September, add what their school teaches each term. We find it online, or you and your child tell us. Joining mid-year? We start from where they are."],
            ["10–15 Minutes a Day", "Bite-sized lessons that follow the classroom, week by week. Keen to keep going? They can pick any topic and revisit anything."],
            ["Ask Atri, Anytime", "Stuck on homework or curious about something new? Atri, our AI guide, explains it step by step and remembers where they need more help."],
            ["Your Sunday Summary", "One short email: on track, ahead, or needs attention, subject by subject. Add a school report and the plan adapts."],
          ].map(([t, d], i) => (
            <li key={t} className="card" style={{ padding: 28, gap: 12 }}>
              <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 40, color: "var(--cobalt)" }}>{i + 1}</span>
              <h3 style={{ fontSize: 22 }}>{t}</h3>
              <p style={{ color: "var(--ink-2)" }}>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Life skills */}
      <section style={{ background: "var(--coral)" }}>
        <div className="wrap section split">
          <div className="main stack">
            <span className="eyebrow" style={{ color: "#8a2f12" }}>Beyond the Curriculum</span>
            <h2 className="h2">Skills for Life, Shaped Around Your Family&apos;s Goals</h2>
            <p className="lead" style={{ color: "#3a2a24" }}>Tell us what matters to your family — saving for something big, starting a small business, speaking with confidence — and Skilluble weaves those skills into the week alongside schoolwork.</p>
          </div>
          <div className="side" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
            {[
              ["Money & Budgeting", "Pocket money plans, saving goals, smart spending."],
              ["Enterprise", "Spot an idea, price it, pitch it."],
              ["Real Challenges", "Projects & UK competitions matched to their interests."],
            ].map(([t, d]) => (
              <div key={t} className="card" style={{ border: 0, padding: 22, gap: 6 }}><h3 style={{ fontSize: 19 }}>{t}</h3><p className="muted" style={{ fontSize: 14 }}>{d}</p></div>
            ))}
            <div className="card dark" style={{ border: 0, padding: 22, gap: 6 }}><h3 style={{ fontSize: 19, color: "var(--lime)" }}>Certificates</h3><p className="muted" style={{ fontSize: 14 }}>Earned through real work, mapped to recognised UK &amp; EU skills frameworks.</p></div>
          </div>
        </div>
      </section>

      {/* Directory */}
      <section className="wrap section stack" style={{ gap: 32 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 20 }}>
          <div className="stack" style={{ gap: 12, maxWidth: 720 }}>
            <span className="eyebrow">Free · No Sign-Up Needed</span>
            <h2 className="h2">The Skills Directory: Every Opportunity Worth Knowing About</h2>
            <p className="lead">{count} competitions, clubs, masterclasses &amp; holiday programmes for ages 11–16 — each one checked against the organiser&apos;s own site, with dates, cost and the skills it builds.</p>
          </div>
          <Link href="/skills-directory" className="btn btn-dark">Browse the Directory</Link>
        </div>
        {soon.length > 0 && (
          <>
            <h3 style={{ fontSize: 18 }}>Closing Soon</h3>
            <div className="grid">{soon.map((o) => <OpportunityCard key={o.slug} o={o} />)}</div>
          </>
        )}
      </section>

      {/* Parents */}
      <section id="parents" style={{ background: "#fff", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap section split" style={{ alignItems: "flex-start" }}>
          <div className="side stack" style={{ gap: 16 }}>
            <span className="eyebrow">For Parents</span>
            <h2 className="h2">You Stay in the Driving Seat</h2>
            <p className="lead">A Digital Learning Parent backs you up. It never replaces you. You set the goals, you see the progress and you decide what changes.</p>
          </div>
          <div className="main grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 24 }}>
            {[
              ["See Every Conversation", "For under-16s, you can read all of your child's chats with Atri."],
              ["Course-Correct in a Tap", "Shift focus to a weak subject, add a goal, or slow the pace."],
              ["Reports That Do Something", "Upload a school report and the next term's plan adapts to it."],
              ["Gentle Reminders", "Installs on any phone, with a daily nudge at a time you choose."],
            ].map(([t, d]) => (
              <div key={t} className="stack" style={{ gap: 8 }}><h3 style={{ fontSize: 20 }}>{t}</h3><p style={{ color: "var(--ink-2)" }}>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingSection />

      {/* FAQ */}
      <section id="faq" className="section" style={{ maxWidth: 900, margin: "0 auto", padding: "88px 24px" }}>
        <h2 className="h2" style={{ marginBottom: 20 }}>Questions Parents Ask</h2>
        <div className="faq">
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Waitlist */}
      <section id="join" className="dark">
        <div className="wrap section split">
          <div className="main stack">
            <span className="pill pill-lime" style={{ alignSelf: "flex-start", fontSize: 14 }}>Waitlist Open</span>
            <h2 className="h2" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>Be First to Know When the Family Plan Opens</h2>
            <p className="lead muted">We&apos;re building daily learning now. Join the waitlist and we&apos;ll email you when the Family Plan opens. Until then, the Skills Directory is free to use.</p>
          </div>
          <div className="side light-card" style={{ background: "var(--paper)", color: "var(--navy)", borderRadius: 28, padding: 30 }}>
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* Schools */}
      <section className="wrap" style={{ padding: "56px 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
        <div className="stack" style={{ gap: 6, maxWidth: 640 }}>
          <h3 style={{ fontSize: 26 }}>Are You a School?</h3>
          <p style={{ color: "var(--ink-2)" }}>Skilluble is available to schools through Lurnable, with whole-school insight &amp; skills mapped to recognised frameworks.</p>
        </div>
        <Link href="/for-schools" className="btn btn-outline">Talk to Us About Your School</Link>
      </section>
    </>
  );
}
