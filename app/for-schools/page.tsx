import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Schools",
  description: "Skilluble comes to schools through Lurnable, with whole-school insight and student skills mapped to recognised UK & EU frameworks.",
  alternates: { canonical: "/for-schools" },
};

export default function ForSchools() {
  return (
    <section className="wrap section stack" style={{ gap: 20, maxWidth: 820 }}>
      <span className="eyebrow">For Schools</span>
      <h1 className="h2">Skilluble for Schools Comes Through Lurnable</h1>
      <p className="lead">Schools get Skilluble as part of Lurnable: whole-school insight into how students are progressing, enrichment opportunities matched to each student, and skills mapped to recognised UK &amp; EU frameworks such as the Skills Builder Universal Framework.</p>
      <p style={{ color: "var(--ink-2)" }}>Certificates say &ldquo;mapped to&rdquo; a framework, never &ldquo;accredited by&rdquo; it.</p>
      <div>
        <a className="btn btn-dark" href="https://lurnable.ai/?utm_source=skilluble&utm_medium=website&utm_campaign=schools_referral_2027&utm_content=for-schools-page">Talk to Lurnable About Your School</a>
      </div>
    </section>
  );
}
