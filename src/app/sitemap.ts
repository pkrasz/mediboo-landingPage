import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Canonical URLs only (trailing slash, matching `trailingSlash: true`). "/en/" is not listed:
// it canonicalises to "/". No lastModified: a build-time date would tell crawlers every page changed on each deploy.
const routes: { path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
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
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
