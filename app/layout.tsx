import type { Metadata } from "next";
import { Header, Footer } from "@/components/Chrome";
import { SITE_URL } from "@/lib/opportunities";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Skilluble · The Digital Parent: 10 Minutes a Day to Know Your Child Is on Track",
    template: "%s · Skilluble",
  },
  description:
    "Skilluble is the digital parent for UK families: daily 10–15 minute lessons from your child's school term plan, plus life skills, UK competitions and a Sunday progress summary. Years 7–11.",
  openGraph: {
    type: "website",
    siteName: "Skilluble",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
