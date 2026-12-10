import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Canonical URLs only (trailing slash, matching `trailingSlash: true`). "/en/" is not listed:
// it canonicalises to "/". No build-time lastModified: it would tell crawlers every page changed on each deploy.
// Guides carry a real, hand-set lastModified (update it when the guide copy changes).
const routes: {
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
  lastModified?: string;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/pl/", changeFrequency: "weekly", priority: 1 },
  { path: "/de/", changeFrequency: "weekly", priority: 1 },
  { path: "/en/support/", changeFrequency: "monthly", priority: 0.5 },
  { path: "/pl/support/", changeFrequency: "monthly", priority: 0.5 },
  { path: "/en/privacy/", changeFrequency: "yearly", priority: 0.3 },
  { path: "/pl/privacy/", changeFrequency: "yearly", priority: 0.3 },
  { path: "/en/terms/", changeFrequency: "yearly", priority: 0.3 },
  { path: "/pl/terms/", changeFrequency: "yearly", priority: 0.3 },
  { path: "/en/delete-data/", changeFrequency: "yearly", priority: 0.3 },
  { path: "/pl/delete-data/", changeFrequency: "yearly", priority: 0.3 },
  { path: "/guides/printable-medication-log/", changeFrequency: "monthly", priority: 0.7, lastModified: "2026-12-10" },
  { path: "/guides/kids-fever-log/", changeFrequency: "monthly", priority: 0.7, lastModified: "2026-12-10" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, changeFrequency, priority, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
  }));
}
