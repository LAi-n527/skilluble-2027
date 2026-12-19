# Skilluble 2027

**Skilluble is the Digital Learning Parent**: daily 10–15 minute lessons from a child's school term plan, life skills, UK competitions, Atri for help, and a Sunday summary for parents. Part of Lurnable Ltd.

This repo is phase 1: the public site.

- Landing page with honest pricing (Skills Directory free · Family Plan £9.99/month, coming soon) and a waitlist
- Skills Directory: 33 verified UK opportunities for ages 11–16, with pages by year group, subject and "Closing Soon"
- SEO, AEO & AI search built in: server-rendered pages, JSON-LD (Organization, SoftwareApplication, FAQPage, Event/Course, ItemList, BreadcrumbList), `robots.txt`, `sitemap.xml`, `llms.txt`
- Every outbound link to an organiser carries UTM tags (`utm_source=skilluble`)

Daily learning, Atri and parent accounts come in phase 2.

## Stack

Next.js (App Router) on Vercel · Supabase (Lurnable Ltd org, its own Skilluble project) · SendGrid.
Kept separate from lurnable-2027 so lurnable.ai is never affected.

## Run locally

```bash
cp .env.example .env.local   # fill in values
npm install
npm run dev                  # http://localhost:3000
```

## Data

`data/opportunities.json` comes from the reviewed **Skills Directory: Launch Content** sheet. Only firm dates (Verified or Confirmed) appear in "Closing Soon" and in structured data. Rows marked "Not for Launch" are hidden.

## Before the waitlist goes live

1. Create the Supabase project and run `supabase/migrations/20261219000000_waitlist.sql`
2. Add env vars in Vercel (see `.env.example`); verify the SendGrid sender domain
3. Review and finalise `/privacy` and `/terms` (currently drafts, `noindex`), then remove `robots.index: false`
4. Add the share image at `public/og/home.png` (1200 × 630)
5. Submit `sitemap.xml` to Google Search Console and Bing Webmaster Tools
