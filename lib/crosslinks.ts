import type { Opportunity } from "@/lib/opportunities";

// Links from Skilluble to Lurnable, Clued & Linkuble. Same pattern as those sites:
// utm_content is the page's slug plus _section, _atlas or footer.
export type Site = "lurnable" | "clued" | "linkuble";
export type CrossLink = { site: Site; title: string; note: string; href: string };

export function crossUrl(url: string, content: string) {
  const u = new URL(url);
  u.searchParams.set("utm_source", "skilluble");
  u.searchParams.set("utm_medium", "referral");
  u.searchParams.set("utm_campaign", "crosslink");
  u.searchParams.set("utm_content", content.slice(0, 80));
  return u.toString();
}

const label = (slug: string, place: string) => `${slug.slice(0, 80 - place.length - 1)}_${place}`;
export const atlasUrl = (slug: string) => crossUrl("https://lurnable.app/career-assessments", label(slug, "atlas"));

/** Chosen by the listing's subject & year groups, so every new listing gets its links without anyone adding them. */
export function crossLinks(o: Opportunity): CrossLink[] {
  const has = (...s: string[]) => o.subjects.some((x) => s.includes(x));
  const at = (url: string) => crossUrl(url, label(o.slug, "section"));
  const clued = has("computing")
    ? { title: "A Teen’s First AI Project Should Have a Testable Problem", path: "first-ai-project-testable-problem" }
    : has("english")
      ? { title: "How Do You Start Reading When You Hate Long Books?", path: "reading-habit-dislike-long-books" }
      : { title: "The Project That Revealed More Than a Career Test", path: "project-more-than-career-test" };
  const older = o.years.some((y) => y >= 9);
  return [
    { site: "clued", title: clued.title, note: "Clued · Article", href: at(`https://clued.media/read/${clued.path}`) },
    older
      ? { site: "lurnable", title: "See Which Degrees Their Subjects Open Up", note: "Lurnable · Free Tool", href: at("https://lurnable.app/subject-builder") }
      : { site: "lurnable", title: "Find Their Career Type", note: "Lurnable · Free, About 2 Minutes", href: at("https://lurnable.app/career-draft") },
    { site: "linkuble", title: "Compare School Bursaries & Scholarships", note: "Linkuble · UK Funding", href: at("https://linkuble.com/school-scholarships") },
  ];
}
