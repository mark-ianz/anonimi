import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";

type Route = { path: string; updated: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number };

/** Bump a page's date when its content meaningfully changes, so crawlers aren't told everything changed daily. */
const ROUTES: Route[] = [
  { path: "", updated: "2026-11-29", changeFrequency: "weekly", priority: 1 },
  { path: "/features", updated: "2026-11-29", changeFrequency: "monthly", priority: 0.9 },
  { path: "/register", updated: "2026-11-29", changeFrequency: "yearly", priority: 0.8 },
  { path: "/temporary", updated: "2026-11-29", changeFrequency: "yearly", priority: 0.7 },
  { path: "/about", updated: "2026-11-29", changeFrequency: "monthly", priority: 0.7 },
  { path: "/faq", updated: "2026-11-29", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", updated: "2026-11-29", changeFrequency: "yearly", priority: 0.5 },
  { path: "/login", updated: "2026-11-29", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy", updated: "2026-11-29", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", updated: "2026-11-29", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: new Date(r.updated),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
