import { JsonLd } from "@/components/Chrome";
import { DirectoryNav } from "@/components/DirectoryNav";
import { OpportunityCard } from "@/components/OpportunityCard";
import { SITE_URL, type Opportunity } from "@/lib/opportunities";

export function DirectoryList({ title, intro, items, current, path }: {
  title: string; intro: string; items: Opportunity[]; current?: string; path: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description: intro,
    url: `${SITE_URL}${path}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((o, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/skills-directory/competitions/${o.slug}`,
        name: o.name,
      })),
    },
  };
  return (
    <section className="wrap section stack" style={{ gap: 32, paddingTop: 40 }}>
      <JsonLd data={jsonLd} />
      <div className="stack" style={{ gap: 14, maxWidth: 800 }}>
        <span className="eyebrow">Skills Directory · Free</span>
        <h1 className="h2" style={{ fontSize: "clamp(34px, 4.4vw, 58px)" }}>{title}</h1>
        <p className="lead">{intro}</p>
      </div>
      <DirectoryNav current={current} />
      {items.length ? (
        <div className="grid">{items.map((o) => <OpportunityCard key={o.slug} o={o} />)}</div>
      ) : (
        <p className="muted">Nothing here right now. Check back soon, as we add opportunities every week.</p>
      )}
      <p className="muted" style={{ fontSize: 14 }}>Every listing is checked against the organiser&apos;s own website. Dates marked &ldquo;to be confirmed&rdquo; are waiting for organisers to publish 2027 details.</p>
    </section>
  );
}
