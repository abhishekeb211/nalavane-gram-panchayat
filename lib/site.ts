import type { Locale } from "./types";

/** English Google query for the Gram Panchayat office. Shared by SITE.maps and the default iframe. */
export const OFFICE_MAP_QUERY = "Gram Panchayat Office, Nalavane, Junnar, Pune 412410";

export const SITE = {
  name: { mr: "नळवणे ग्रामपंचायत", en: "Nalavane Gram Panchayat" },
  place: { mr: "ता. जुन्नर, जि. पुणे", en: "Taluka Junnar, District Pune" },
  address: {
    mr: "ग्रामपंचायत कार्यालय, नळवणे, ता. जुन्नर, जि. पुणे - ४१२४१०, महाराष्ट्र",
    en: "Gram Panchayat office, Nalavane, Taluka Junnar, District Pune - 412410, Maharashtra",
  },
  lastUpdated: "2026-12-18",
  portal:
    "https://aaplesarkar.mahaonline.gov.in/en/CommonForm/CitizenServices_RTS",
  aapleSarkar: "https://aaplesarkar.mahaonline.gov.in/",
  egram: "https://egramswaraj.gov.in/",
  // punezp.gov.in and www.punezp.gov.in both resolve in public DNS to the NIC
  // address 164.100.52.216. HTTPS from this network was reset. The Rural
  // Development department lists https://www.punezp.gov.in/ as the Zilla Parishad site.
  puneZp: "https://www.punezp.gov.in/",
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_MAP_QUERY)}`,
  crs: "https://dc.crsorgi.gov.in/",
  namoShetkari: "https://nsmny.mahait.org",
  helpline: "1800 120 8040",
} as const;

/**
 * Origin for absolute public URLs such as sitemap and robots.
 * Reads NEXT_PUBLIC_SITE_URL only. Returns null when that value is missing,
 * not an http(s) URL, or a vercel.app host. There is no default host.
 * Set NEXT_PUBLIC_SITE_URL in the server environment once an official domain
 * exists. Do not point it at a vercel.app URL.
 */
export function siteOrigin(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  const host = url.hostname.toLowerCase();
  if (host === "vercel.app" || host.endsWith(".vercel.app")) return null;
  return url.origin;
}

export function localeHref(locale: Locale, path: string): string {
  const hashAt = path.indexOf("#");
  const hash = hashAt >= 0 ? path.slice(hashAt) : "";
  const beforeHash = hashAt >= 0 ? path.slice(0, hashAt) : path;
  const queryAt = beforeHash.indexOf("?");
  const query = queryAt >= 0 ? beforeHash.slice(queryAt) : "";
  const pathname = queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash;
  const bare = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const prefixed = locale === "en" ? (bare === "/" ? "/en" : `/en${bare}`) : bare;
  return `${prefixed}${query}${hash}`;
}

export function switchHref(pathname: string, search: string, target: Locale): string {
  const bare = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  return `${localeHref(target, bare)}${search || ""}`;
}
