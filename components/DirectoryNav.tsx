import Link from "next/link";
import { SUBJECTS, YEARS } from "@/lib/opportunities";

export function DirectoryNav({ current }: { current?: string }) {
  return (
    <nav aria-label="Browse the directory" className="stack" style={{ gap: 12 }}>
      <div className="chips">
        <Link className="chip" href="/skills-directory" aria-current={!current ? "page" : undefined}>All</Link>
        <Link className="chip" href="/skills-directory/closing-soon" aria-current={current === "closing-soon" ? "page" : undefined}>Closing Soon</Link>
        {YEARS.map((y) => (
          <Link key={y} className="chip" href={`/skills-directory/year-${y}`} aria-current={current === `year-${y}` ? "page" : undefined}>Year {y}</Link>
        ))}
      </div>
      <div className="chips">
        {Object.entries(SUBJECTS).map(([k, v]) => (
          <Link key={k} className="chip" href={`/skills-directory/${k}`} aria-current={current === k ? "page" : undefined}>{v}</Link>
        ))}
      </div>
    </nav>
  );
}
