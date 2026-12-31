import type { MetadataRoute } from "next";
import { localePath, siteBaseUrl } from "@/i18n/config";
import { getNotices, getServices, getWorks } from "@/data/loaders";

const HUBS = [
  "/",
  "/seva",
  "/karbhar",
  "/jalyukta",
  "/jalyukta/drought-resilience",
  "/gaav",
  "/gaav/agriculture",
  "/sampark",
  "/policies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteBaseUrl() ?? "https://nalavane-gram-panchayat.vercel.app";
  const all = [
    ...HUBS,
    ...getServices().items.map((s) => `/seva/${s.id}`),
    ...getWorks().items.map((w) => `/karbhar/works/${w.id}`),
    ...getNotices().regionalPress.map((n) => `/karbhar/notices/${n.id}`),
  ];

  return all.flatMap((bare) => {
    const mrRel = localePath("mr", bare);
    const enRel = localePath("en", bare);
    const mrUrl = mrRel === "/" ? origin : `${origin}${mrRel}`;
    const enUrl = `${origin}${enRel}`;
    const alternates = {
      languages: {
        mr: mrUrl,
        en: enUrl,
        "x-default": mrUrl,
      },
    };
    return [
      { url: mrUrl, alternates },
      { url: enUrl, alternates },
    ];
  });
}
