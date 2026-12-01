import type { MetadataRoute } from "next";
import { portfolio } from "@/config/portfolio.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${portfolio.seo.url}/sitemap.xml`,
    host: portfolio.seo.url,
  };
}
