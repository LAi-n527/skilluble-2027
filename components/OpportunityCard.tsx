import Link from "next/link";
import { formatDate, yearsLabel, type Opportunity } from "@/lib/opportunities";

export function OpportunityCard({ o }: { o: Opportunity }) {
  const badge = o.deadline && o.status !== "Check Date"
    ? { text: `Deadline ${formatDate(o.deadline)}`, cls: "pill-coral" }
    : o.status === "Check Date"
      ? { text: "2027 dates to be confirmed", cls: "pill-blue" }
      : { text: o.type, cls: "pill-lime" };
  return (
    <Link href={`/skills-directory/competitions/${o.slug}`} className="card">
      <span className={`pill ${badge.cls}`} style={{ alignSelf: "flex-start" }}>{badge.text}</span>
      <h3>{o.name}</h3>
      <p className="card-desc">{o.description}</p>
      <p className="muted" style={{ fontSize: 14 }}>
        {o.free ? "Free" : o.cost} · {yearsLabel(o.years)} · {o.skills[0]}
      </p>
    </Link>
  );
}
