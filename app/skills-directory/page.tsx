import type { Metadata } from "next";
import { DirectoryList } from "@/components/DirectoryList";
import { getAll } from "@/lib/opportunities";

export const metadata: Metadata = {
  title: "Competitions & Opportunities for Ages 11–16",
  description: "Free, checked list of UK competitions, clubs, masterclasses and holiday programmes for Years 7–11, with 2026–27 dates, costs and official links.",
  alternates: { canonical: "/skills-directory" },
};

export default function DirectoryHome() {
  const items = getAll();
  return (
    <DirectoryList
      title="Competitions & Opportunities for Ages 11–16"
      intro={`${items.length} UK competitions, clubs, masterclasses and holiday programmes for Years 7–11, each with its 2026–27 dates, cost, the skills it builds and a link to the official site.`}
      items={items}
      path="/skills-directory"
    />
  );
}
