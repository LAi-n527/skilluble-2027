import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/opportunities";

// Search and AI-assistant crawlers are welcome on public pages.
// Signed-in areas (/app, /parent) hold children's data: blocked here AND behind login.
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/app/", "/parent/", "/api/"];
  const ai = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...ai.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
