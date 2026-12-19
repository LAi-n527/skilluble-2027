"use client";

import { useState } from "react";

export function WaitlistForm({ source = "landing", buttonLabel = "Join the Waitlist" }: { source?: string; buttonLabel?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const form = new FormData(e.currentTarget);
    const params = new URLSearchParams(window.location.search);
    const body = {
      name: form.get("name"),
      email: form.get("email"),
      childYear: form.get("childYear"),
      school: form.get("school"),
      consent: form.get("consent") === "on",
      source,
      utm: {
        source: params.get("utm_source"),
        medium: params.get("utm_medium"),
        campaign: params.get("utm_campaign"),
        content: params.get("utm_content"),
      },
      website: form.get("website"), // honeypot
    };
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) setState("done");
    else {
      const j = await res.json().catch(() => ({}));
      setError(j.error ?? "Something went wrong. Please try again.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="stack" role="status">
        <h3 style={{ fontSize: 28 }}>You&apos;re on the List</h3>
        <p className="muted">Thank you. We&apos;ve sent you a confirmation email, and we&apos;ll email you as soon as the Family Plan opens.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Your Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <div className="form-row">
        <label>Child&apos;s Year
          <select name="childYear" defaultValue="Year 8">
            {["Year 7", "Year 8", "Year 9", "Year 10", "Year 11"].map((y) => <option key={y}>{y}</option>)}
          </select>
        </label>
        <label>School (optional)<input name="school" autoComplete="off" /></label>
      </div>
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label style={{ flexDirection: "row", alignItems: "flex-start", gap: 10, fontWeight: 500 }}>
        <input type="checkbox" name="consent" required style={{ marginTop: 3 }} />
        <span>I&apos;m a parent or guardian and agree to Skilluble emailing me about launch. See our <a href="/privacy">privacy notice</a>.</span>
      </label>
      <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : buttonLabel}
      </button>
      {state === "error" && <p role="alert" style={{ color: "#a3260b" }}>{error}</p>}
      <p className="muted" style={{ fontSize: 13 }}>We&apos;ll only email you about Skilluble. Unsubscribe anytime.</p>
    </form>
  );
}
