import type { MetadataRoute } from "next";
import { siteBaseUrl } from "@/i18n/config";

export default function robots(): MetadataRoute.Robots {
  const origin = siteBaseUrl() ?? "https://nalavane-gram-panchayat.vercel.app";
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/studio", "/admin", "/api/"] }],
    sitemap: `${origin}/sitemap.xml`,
  };
}
