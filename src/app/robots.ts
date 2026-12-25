import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// AI search crawlers are explicitly allowed so the agency can be cited by
// ChatGPT, Claude, Perplexity, Meta AI and Google AI Overviews. /admin stays private.
const aiBots = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Claude-SearchBot",
  "Meta-ExternalAgent",
  "Amazonbot",
  "cohere-ai",
  "CCBot",
  "anthropic-ai",
  "Claude-Web",
  "Applebot",
  "Meta-ExternalFetcher",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/"],
      },
      ...aiBots.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/admin", "/admin/"],
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
