import type { MetadataRoute } from "next";
import { localePath, siteBaseUrl } from "@/i18n/config";
import { getNotices, getServices, getWorks } from "@/data/loaders";

const HUBS = ["/", "/seva", "/karbhar", "/jalyukta", "/gaav", "/sampark", "/policies"];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteBaseUrl() ?? "https://nalavane-gram-panchayat.vercel.app";
  const all = [
    ...HUBS,
    ...getServices().items.map((s) => `/seva/${s.id}`),
    ...getWorks().items.map((w) => `/karbhar/works/${w.id}`),
    ...getNotices().regionalPress.map((n) => `/karbhar/notices/${n.id}`),
  ];
  const now = new Date();
  return all.flatMap((bare) => {
    const mrUrl = `${origin}${localePath("mr", bare)}`;
    const enUrl = `${origin}${localePath("en", bare)}`;
    return [
      { url: mrUrl, lastModified: now, alternates: { languages: { mr: mrUrl, en: enUrl } } },
      { url: enUrl, lastModified: now, alternates: { languages: { mr: mrUrl, en: enUrl } } },
    ];
  });
}
