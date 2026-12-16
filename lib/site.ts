import type { Locale } from "./types";

export const SITE = {
  name: { mr: "नळवणे ग्रामपंचायत", en: "Nalavane Gram Panchayat" },
  place: { mr: "ता. जुन्नर, जि. पुणे", en: "Taluka Junnar, District Pune" },
  portal:
    "https://aaplesarkar.mahaonline.gov.in/en/CommonForm/CitizenServices_RTS",
  aapleSarkar: "https://aaplesarkar.mahaonline.gov.in/",
  egram: "https://egramswaraj.gov.in/",
  // punezp.gov.in and www.punezp.gov.in both resolve in public DNS to the NIC
  // address 164.100.52.216. HTTPS from this network was reset. The Rural
  // Development department lists https://www.punezp.gov.in/ as the Zilla Parishad site.
  puneZp: "https://www.punezp.gov.in/",
  maps: "https://www.google.com/maps/search/?api=1&query=Nalavane%2C%20Junnar%2C%20Pune%20412410",
  crs: "https://dc.crsorgi.gov.in/",
  namoShetkari: "https://nsmny.mahait.org",
  helpline: "1800 120 8040",
} as const;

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
