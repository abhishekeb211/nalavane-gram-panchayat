import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  const robots: MetadataRoute.Robots = {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/staff", "/en/staff", "/api"],
    },
  };
  // The Sitemap line must be absolute. Include it only for an official http(s) origin.
  if (origin) robots.sitemap = `${origin}/sitemap.xml`;
  return robots;
}
