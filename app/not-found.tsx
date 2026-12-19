import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section stack" style={{ gap: 16 }}>
      <h1 className="h2">We Couldn&apos;t Find That Page</h1>
      <p className="lead">It may have moved. Try the Skills Directory instead.</p>
      <div><Link className="btn btn-dark" href="/skills-directory">Browse the Directory</Link></div>
    </section>
  );
}
