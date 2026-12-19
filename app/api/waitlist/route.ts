import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const YEARS = ["Year 7", "Year 8", "Year 9", "Year 10", "Year 11"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(v: unknown, max = 200) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const childYear = YEARS.includes(clean(body.childYear)) ? clean(body.childYear) : null;
  const school = clean(body.school, 160) || null;
  const utm = (body.utm ?? {}) as Record<string, unknown>;

  if (!name || !EMAIL.test(email)) {
    return NextResponse.json({ error: "Please add your name and a valid email." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "Please tick the box to agree to launch emails." }, { status: 400 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("waitlist: Supabase env vars missing");
    return NextResponse.json({ error: "The waitlist isn't open yet. Please try again soon." }, { status: 503 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("waitlist").upsert(
    {
      name,
      email,
      child_year: childYear,
      school,
      consent: true,
      source: clean(body.source, 80) || "landing",
      utm_source: clean(utm.source, 100) || null,
      utm_medium: clean(utm.medium, 100) || null,
      utm_campaign: clean(utm.campaign, 100) || null,
      utm_content: clean(utm.content, 100) || null,
    },
    { onConflict: "email", ignoreDuplicates: true },
  );
  if (error) {
    console.error("waitlist insert failed", error.message);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  await sendConfirmation(email, name).catch((e) => console.error("waitlist email failed", e));
  return NextResponse.json({ ok: true });
}

async function sendConfirmation(email: string, name: string) {
  const apiKey = process.env.SENDGRID_API_KEY;
  const from = process.env.SENDGRID_FROM_EMAIL;
  if (!apiKey || !from) return;
  const first = name.split(" ")[0];
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://skilluble.com";
  const text = `Hi ${first},

Thank you for joining the Skilluble waitlist. You're on the list, and we'll email you as soon as the Family Plan opens (£9.99 a month per family).

Until then, the Skills Directory is free to use: ${site}/skills-directory?utm_source=skilluble&utm_medium=email&utm_campaign=waitlist_confirmation

Skilluble · The Digital Learning Parent
Part of Lurnable Ltd

You're receiving this because you joined the waitlist at skilluble.com. Reply "unsubscribe" to be removed.`;
  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      personalizations: [{ to: [{ email }] }],
      from: { email: from, name: "Skilluble" },
      subject: "You're on the Skilluble Waitlist",
      content: [{ type: "text/plain", value: text }],
    }),
  });
  if (!res.ok) throw new Error(`SendGrid ${res.status}`);
}
