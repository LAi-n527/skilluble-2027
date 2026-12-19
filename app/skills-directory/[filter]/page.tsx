import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryList } from "@/components/DirectoryList";
import { bySubject, byYear, closingSoon, SUBJECTS, YEARS } from "@/lib/opportunities";

export const revalidate = 86400;

type Params = { filter: string };

function resolve(filter: string) {
  if (filter === "closing-soon") {
    return {
      title: "Closing Soon: Competition Deadlines for Ages 11–16",
      intro: "UK competitions and opportunities for Years 7–11 with firm deadlines in the next four months, soonest first.",
      items: closingSoon(),
    };
  }
  const y = /^year-(\d+)$/.exec(filter);
  if (y && YEARS.includes(Number(y[1]))) {
    const n = Number(y[1]);
    return {
      title: `Competitions for Year ${n} Students in the UK (2026–27)`,
      intro: `Every competition and opportunity open to Year ${n} students this school year, with deadlines, costs and how to enter.`,
      items: byYear(n),
    };
  }
  if (SUBJECTS[filter]) {
    return {
      title: `${SUBJECTS[filter]} Competitions & Opportunities for Ages 11–16`,
      intro: `UK ${SUBJECTS[filter].toLowerCase()} competitions, clubs and programmes for Years 7–11, with 2026–27 dates and official links.`,
      items: bySubject(filter),
    };
  }
  return null;
}

export function generateStaticParams(): Params[] {
  return ["closing-soon", ...YEARS.map((y) => `year-${y}`), ...Object.keys(SUBJECTS)].map((filter) => ({ filter }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { filter } = await params;
  const r = resolve(filter);
  if (!r) return {};
  return { title: r.title, description: r.intro, alternates: { canonical: `/skills-directory/${filter}` } };
}

export default async function FilterPage({ params }: { params: Promise<Params> }) {
  const { filter } = await params;
  const r = resolve(filter);
  if (!r) notFound();
  return <DirectoryList {...r} current={filter} path={`/skills-directory/${filter}`} />;
}
