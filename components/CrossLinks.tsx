import type { Opportunity } from "@/lib/opportunities";
import { atlasUrl, crossLinks, crossUrl, type Site } from "@/lib/crosslinks";

function Mark({ site }: { site: Site }) {
  if (site === "lurnable") {
    return (
      <svg className="x-mark" width="44" height="44" viewBox="0 0 300 300" aria-hidden="true">
        <rect width="300" height="300" fill="#1e174d" />
        <g fill="#fe0000">
          <path d="M111 23.5H179.5L127.5 223H58Z" />
          <path d="M171.5 153H241.5L224.5 219C219.5 238 208 254 192 264C177 272 160 275 142.5 276L140 251.2C155 249 166 243 173 235C176.5 231 178.8 227 179.5 223.4H152.5Z" />
        </g>
      </svg>
    );
  }
  if (site === "clued") {
    return (
      <svg className="x-mark" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
        <rect width="44" height="44" fill="#111c3d" />
        <text x="10" y="31" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="28" fill="#fff">c<tspan fill="#ff6b2c">.</tspan></text>
      </svg>
    );
  }
  return (
    <svg className="x-mark" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" fill="#ffe8da" />
      <circle cx="17" cy="22" r="8.5" fill="none" stroke="#2a1e3b" strokeWidth="3" />
      <circle cx="27" cy="22" r="8.5" fill="none" stroke="#c2410c" strokeWidth="3" />
    </svg>
  );
}

export function TakeThisFurther({ o }: { o: Opportunity }) {
  return (
    <section className="further" aria-labelledby="further">
      <div className="further-links">
        <h2 id="further">Take This Further</h2>
        {crossLinks(o).map((l) => (
          <a key={l.href} className="further-link" href={l.href} target="_blank" rel="noopener">
            <Mark site={l.site} />
            <span><strong>{l.title}</strong><small>{l.note}</small></span>
          </a>
        ))}
        <p className="muted">Skilluble, Clued &amp; Linkuble are owned by Lurnable.</p>
      </div>
      <div className="further-atlas">
        <span className="further-label">For Parents &amp; Carers</span>
        <h3>Not Sure What Fits Your Child?</h3>
        <p>Lurnable Atlas Shows the Careers, Subjects &amp; Courses That Suit Your Child, &amp; Why.</p>
        <a className="btn btn-dark" href={atlasUrl(o.slug)} target="_blank" rel="noopener">See Lurnable Atlas</a>
      </div>
    </section>
  );
}

const PLATFORMS: { site: Site; name: string; note: string; url: string }[] = [
  { site: "lurnable", name: "Lurnable Free Tools", note: "For Subjects, Courses & Careers", url: "https://lurnable.app/" },
  { site: "lurnable", name: "Lurnable Advisory", note: "Work With a Dedicated Advisor", url: "https://lurnable.app/advisory" },
  { site: "clued", name: "Clued", note: "Stories & Insight on Education & Work", url: "https://clued.media/" },
  { site: "linkuble", name: "Linkuble", note: "Find UK Scholarships & Bursaries", url: "https://linkuble.com/" },
];

export function FooterPlatforms() {
  return (
    <section className="x-row" aria-labelledby="x-row">
      <h2 id="x-row">Learning Well? Plan What Comes Next.</h2>
      <div className="x-cards">
        {PLATFORMS.map((p) => (
          <a key={p.name} className="x-card" href={crossUrl(p.url, "footer")} target="_blank" rel="noopener">
            <Mark site={p.site} />
            <span><strong>{p.name}</strong><small>{p.note}</small></span>
          </a>
        ))}
      </div>
    </section>
  );
}
