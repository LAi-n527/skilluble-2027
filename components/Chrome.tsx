import Link from "next/link";

export function Header() {
  return (
    <header className="header">
      <Link href="/" className="logo" aria-label="Skilluble home">
        <span className="logo-mark" aria-hidden="true"><span /></span>
        Skilluble
      </Link>
      <nav className="nav nav-main" aria-label="Main">
        <Link href="/digital-learning-parent">Our Vision</Link>
        <Link href="/#how">How It Works</Link>
        <Link href="/skills-directory">Skills Directory</Link>
        <Link href="/#parents">For Parents</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/#faq">FAQs</Link>
      </nav>
      <Link href="/#join" className="btn btn-dark header-cta">Join the Waitlist</Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>Skilluble is part of Lurnable Ltd, registered in England &amp; Wales.</p>
        <nav aria-label="Footer" className="nav">
          <Link href="/about">About</Link>
          <Link href="/digital-learning-parent/charter">Our Charter</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/for-schools">For Schools</Link>
          <a href="https://lurnable.app/?utm_source=skilluble&utm_medium=website&utm_campaign=cross_brand_2027&utm_content=footer">Lurnable</a>
        </nav>
      </div>
    </footer>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
