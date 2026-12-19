import type { MetadataRoute } from "next";
import { getAll, SITE_URL, SUBJECTS, YEARS } from "@/lib/opportunities";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["", "/digital-learning-parent", "/digital-learning-parent/charter", "/about", "/skills-directory", "/skills-directory/closing-soon", "/pricing", "/for-schools", "/privacy", "/terms"];
  return [
    ...fixed.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now })),
    ...YEARS.map((y) => ({ url: `${SITE_URL}/skills-directory/year-${y}`, lastModified: now })),
    ...Object.keys(SUBJECTS).map((s) => ({ url: `${SITE_URL}/skills-directory/${s}`, lastModified: now })),
    ...getAll().map((o) => ({ url: `${SITE_URL}/skills-directory/competitions/${o.slug}`, lastModified: new Date(o.checkedOn) })),
  ];
}
