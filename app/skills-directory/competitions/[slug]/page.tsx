import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/Chrome";
import { TakeThisFurther } from "@/components/CrossLinks";
import { OpportunityCard } from "@/components/OpportunityCard";
import { WaitlistForm } from "@/components/WaitlistForm";
import {
  formatDate, getAll, getBySlug, similar, SITE_URL, SUBJECTS, trackedUrl, yearsLabel,
} from "@/lib/opportunities";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAll().map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const o = getBySlug(slug);
  if (!o) return {};
  const firm = o.status !== "Check Date";
  return {
    title: `${o.name}: Dates, Ages & How to Enter`,
    description: `${o.description.split(". ")[0]}. ${o.ages}. ${o.free ? "Free" : o.cost}. ${firm ? o.keyDates : "2027 dates to be confirmed"}. Checked against the official site on ${formatDate(o.checkedOn)}.`.slice(0, 300),
    alternates: { canonical: `/skills-directory/competitions/${o.slug}` },
  };
}

function summary(o: NonNullable<ReturnType<typeof getBySlug>>) {
  const who = `${o.name} is ${o.free ? "a free" : "a"} ${o.type.toLowerCase()} for ${yearsLabel(o.years)} students in the UK.`;
  if (o.status === "Check Date") return `${who} The organiser hasn't published 2027 dates yet; here is what we know so far.`;
  if (o.deadline) return `${who} The key deadline is ${formatDate(o.deadline)}.`;
  return `${who} ${o.keyDates}.`;
}

export default async function ListingPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const o = getBySlug(slug);
  if (!o) notFound();

  const url = `${SITE_URL}/skills-directory/competitions/${o.slug}`;
  const firm = o.status === "Verified" || o.status === "Confirmed";
  const isEvent = o.type === "Competition";

  const main: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": isEvent ? "Event" : "Course",
    name: o.name,
    description: o.description,
    url,
    isAccessibleForFree: o.free,
    audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: o.ages },
    sameAs: o.officialUrl,
  };
  // Only firm dates go into markup: wrong dates can cost rich results.
  if (isEvent && firm && o.deadline) {
    main.endDate = o.deadline;
    main.eventStatus = "https://schema.org/EventScheduled";
    main.eventAttendanceMode = "https://schema.org/MixedEventAttendanceMode";
    main.location = { "@type": "VirtualLocation", url: o.officialUrl };
  }
  if (!isEvent) main.provider = { "@type": "Organization", name: o.name, sameAs: o.officialUrl };

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Skilluble", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Skills Directory", item: `${SITE_URL}/skills-directory` },
      { "@type": "ListItem", position: 3, name: o.name, item: url },
    ],
  };



  return (
    <article className="wrap section stack" style={{ gap: 28, paddingTop: 32, maxWidth: 1008 }}>
      <JsonLd data={main} />
      <JsonLd data={crumbs} />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Skilluble</Link><span aria-hidden="true">›</span>
        <Link href="/skills-directory">Skills Directory</Link><span aria-hidden="true">›</span>
        <span>{o.name}</span>
      </nav>
      <div className="stack" style={{ gap: 14 }}>
        <span className={`pill ${firm ? "pill-lime" : "pill-blue"}`} style={{ alignSelf: "flex-start" }}>
          {firm ? `Dates checked ${formatDate(o.checkedOn)}` : "2027 dates to be confirmed"}
        </span>
        <h1 className="h2" style={{ fontSize: "clamp(34px, 4.4vw, 56px)" }}>{o.name}</h1>
        <p className="lead" style={{ fontSize: 20 }}>{summary(o)}</p>
      </div>
      <section className="stack" style={{ gap: 10 }}>
        <h2 style={{ fontSize: 24 }}>About This Opportunity</h2>
        <p style={{ fontSize: 18, color: "var(--ink-2)", maxWidth: 760 }}>{o.description}</p>
      </section>
      <div className="fact-grid">
        <div className="fact fact-lime"><span className="fact-label">Who Can Enter</span><p>{o.ages}</p></div>
        <div className="fact fact-coral"><span className="fact-label">Key Dates (2026–27)</span><p>{o.keyDates}</p></div>
        <div className="fact fact-blue"><span className="fact-label">Cost</span><p>{o.free ? <span className="pill pill-lime">Free</span> : o.cost}</p></div>
        <div className="fact fact-cream"><span className="fact-label">Format</span><p>{o.format}</p></div>
        <div className="fact fact-navy fact-wide">
          <span className="fact-label">Skills It Builds</span>
          <div className="chips">{o.skills.map((s) => <span key={s} className="skill-chip">{s}</span>)}</div>
        </div>
        <div className="fact fact-white fact-wide">
          <span className="fact-label">Subjects &amp; Year Groups</span>
          <div className="chips">
            {o.subjects.map((s) => <Link key={s} href={`/skills-directory/${s}`} className="tag tag-coral">{SUBJECTS[s] ?? s}</Link>)}
            {o.years.map((y) => <Link key={y} href={`/skills-directory/year-${y}`} className="tag tag-blue">Year {y}</Link>)}
          </div>
        </div>
      </div>
      {o.notes && <p style={{ color: "var(--ink-2)" }}>{o.notes}</p>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <a className="btn btn-primary" href={trackedUrl(o)} rel="noopener" target="_blank">Go to the Official Site</a>
        <a className="btn btn-outline" href="#remind">Remind Me Before It Closes</a>
      </div>
      <p className="muted" style={{ fontSize: 14 }}>
        Checked against the official site on {formatDate(o.checkedOn)}. Always confirm entry rules with the organiser. Spotted a change? Email hello@skilluble.com.
      </p>
      <section id="remind" className="split" style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 24, padding: 28, gap: 28, alignItems: "flex-start" }}>
        <div className="main stack" style={{ gap: 10 }}>
          <h2 style={{ fontSize: 26 }}>Never Miss a Deadline</h2>
          <p style={{ color: "var(--ink-2)" }}>Join free and we&apos;ll email you before {o.name} and similar opportunities for your child&apos;s year close. You&apos;ll also hear first when the Family Plan opens.</p>
          <ul className="perks">
            <li><span className="perk-dot perk-lime" aria-hidden="true" />Only deadlines for your child&apos;s year</li>
            <li><span className="perk-dot perk-coral" aria-hidden="true" />New verified opportunities every month</li>
            <li><span className="perk-dot perk-blue" aria-hidden="true" />Free, no spam, unsubscribe anytime</li>
          </ul>
        </div>
        <div className="side"><WaitlistForm source={`reminder:${o.slug}`} buttonLabel="Remind Me" /></div>
      </section>
      {similar(o).length > 0 && (
        <section className="stack" style={{ gap: 16, marginTop: 24 }}>
          <h2 style={{ fontSize: 26 }}>Similar Opportunities</h2>
          <div className="grid">{similar(o).map((x) => <OpportunityCard key={x.slug} o={x} />)}</div>
        </section>
      )}
      <TakeThisFurther o={o} />
    </article>
  );
}
