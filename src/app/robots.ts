import type { MetadataRoute } from "next";
import { siteBaseUrl } from "@/i18n/config";

export default function robots(): MetadataRoute.Robots {
  const origin = siteBaseUrl();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/studio", "/admin", "/api/"] }],
    ...(origin ? { sitemap: `${origin}/sitemap.xml` } : {}),
  };
}
