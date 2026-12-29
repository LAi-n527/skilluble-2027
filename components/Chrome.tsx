import Link from "next/link";
import { FooterPlatforms } from "@/components/CrossLinks";
import { crossUrl } from "@/lib/crosslinks";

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
        <FooterPlatforms />
        <div className="footer-base">
          <p>© 2026 Skilluble, part of <a href={crossUrl("https://www.lurnable.com/", "footer")} target="_blank" rel="noopener">Lurnable</a> Ltd, registered in England &amp; Wales.</p>
          <nav aria-label="Footer" className="nav">
            <Link href="/about">About</Link>
            <Link href="/digital-learning-parent/charter">Our Charter</Link>
            <Link href="/for-schools">For Schools</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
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
