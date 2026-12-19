import data from "@/data/opportunities.json";

export type Status = "Verified" | "Confirmed" | "Check Date" | "Not for Launch";

export type Opportunity = {
  slug: string;
  name: string;
  status: Status;
  type: string;
  ages: string;
  years: number[];
  keyDates: string;
  deadline: string | null; // ISO date, only when the exact date is known
  cost: string;
  free: boolean;
  format: string;
  skills: string[];
  subjects: string[];
  officialUrl: string;
  notes: string;
  description: string;
  checkedOn: string;
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://skilluble.com";

export const SUBJECTS: Record<string, string> = {
  maths: "Maths",
  computing: "Computing",
  science: "Science",
  engineering: "Engineering",
  english: "English & Writing",
  languages: "Languages",
  humanities: "Humanities",
  geography: "Geography",
  history: "History",
  art: "Art & Design",
  business: "Business & Enterprise",
  "life-skills": "Life Skills & Leadership",
};

export const YEARS = [7, 8, 9, 10, 11];

const all = (data as Opportunity[]).filter((o) => o.status !== "Not for Launch");

export function getAll(): Opportunity[] {
  return [...all].sort((a, b) => a.name.localeCompare(b.name));
}

export function getBySlug(slug: string): Opportunity | undefined {
  return all.find((o) => o.slug === slug);
}

export function byYear(year: number) {
  return getAll().filter((o) => o.years.includes(year));
}

export function bySubject(subject: string) {
  return getAll().filter((o) => o.subjects.includes(subject));
}

/** Only firm dates (Verified or Confirmed) count as "closing soon". */
export function closingSoon(today = new Date(), days = 120) {
  const end = new Date(today.getTime() + days * 86400000);
  return all
    .filter((o) => o.deadline && (o.status === "Verified" || o.status === "Confirmed"))
    .filter((o) => {
      const d = new Date(o.deadline as string);
      return d >= today && d <= end;
    })
    .sort((a, b) => (a.deadline as string).localeCompare(b.deadline as string));
}

export function similar(o: Opportunity, n = 3) {
  return getAll()
    .filter((x) => x.slug !== o.slug && x.subjects.some((s) => o.subjects.includes(s)))
    .slice(0, n);
}

/** Outbound link with campaign tags so organisers see Skilluble as the source. */
export function trackedUrl(o: Opportunity, medium = "skills_directory") {
  const u = new URL(o.officialUrl);
  u.searchParams.set("utm_source", "skilluble");
  u.searchParams.set("utm_medium", medium);
  u.searchParams.set("utm_campaign", "directory_launch_2027");
  u.searchParams.set("utm_content", o.slug);
  return u.toString();
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function yearsLabel(years: number[]) {
  if (years.length === 5) return "Years 7–11";
  if (years.length === 1) return `Year ${years[0]}`;
  return `Years ${years[0]}–${years[years.length - 1]}`;
}
