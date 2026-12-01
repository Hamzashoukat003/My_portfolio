import type { MetadataRoute } from "next";
import { portfolio } from "@/config/portfolio.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = portfolio.seo.url;
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...portfolio.projects.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
