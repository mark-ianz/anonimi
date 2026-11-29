import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";

/** Private app and one-off auth routes; they also send X-Robots-Tag: noindex (see next.config.ts). */
const DISALLOW = [
  "/chat",
  "/contacts",
  "/archive",
  "/blocked",
  "/groups",
  "/message-requests",
  "/profile",
  "/search",
  "/settings",
  "/support",
  "/user",
  "/admin",
  "/verify",
  "/verify-link",
  "/forgot-password",
  "/reset-password",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      // Opt out of AI-training crawlers (kept from the previous policy).
      { userAgent: ["GPTBot", "ChatGPT-User", "Google-Extended", "CCBot"], disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
