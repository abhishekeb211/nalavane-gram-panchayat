import type { Metadata } from "next";

export type Locale = "mr" | "en";

export const LOCALES: readonly Locale[] = ["mr", "en"] as const;

export interface LocalizedText {
  mr: string;
  en?: string;
}

export function isLocale(value: string): value is Locale {
  return value === "mr" || value === "en";
}

export function localePath(lang: Locale, path: string): string {
  const hashAt = path.indexOf("#");
  const hash = hashAt >= 0 ? path.slice(hashAt) : "";
  const beforeHash = hashAt >= 0 ? path.slice(0, hashAt) : path;
  const queryAt = beforeHash.indexOf("?");
  const query = queryAt >= 0 ? beforeHash.slice(queryAt) : "";
  const pathname = queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash;
  const bare = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const clean = bare === "/mr" ? "/" : bare.replace(/^\/mr(?=\/)/, "") || "/";

  if (lang === "en") {
    const prefixed = clean === "/" ? "/en" : `/en${clean}`;
    return `${prefixed}${query}${hash}`;
  }
  return `${clean}${query}${hash}`;
}

export function stripLocale(pathname: string): string {
  if (pathname === "/en" || pathname === "/mr") return "/";
  return pathname.replace(/^\/(?:en|mr)(?=\/)/, "") || "/";
}

export function switchLocalePath(pathname: string, target: Locale, search = "", hash = ""): string {
  return `${localePath(target, stripLocale(pathname))}${search}${hash}`;
}

export function pickText(text: LocalizedText | undefined | null, lang: Locale): string {
  if (!text) return "";
  if (lang === "en") return text.en && text.en.trim().length > 0 ? text.en : text.mr;
  return text.mr;
}

export function pickTextWithFallback(text: LocalizedText | undefined | null, lang: Locale) {
  if (!text) return { value: "", marathiOnly: false };
  if (lang === "en") {
    const hasEn = Boolean(text.en && text.en.trim().length > 0);
    return {
      value: hasEn ? (text.en as string) : text.mr,
      marathiOnly: !hasEn && Boolean(text.mr.trim()),
    };
  }
  return { value: text.mr, marathiOnly: false };
}

export function siteBaseUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    return u.origin;
  } catch {
    return null;
  }
}

export function buildAlternates(lang: Locale, barePath: string): Metadata["alternates"] {
  const origin = siteBaseUrl() ?? "https://nalavane-gram-panchayat.vercel.app";
  const mrRel = localePath("mr", barePath);
  const enRel = localePath("en", barePath);
  const mr = mrRel === "/" ? origin : `${origin}${mrRel}`;
  const en = `${origin}${enRel}`;
  return {
    canonical: lang === "en" ? en : mr,
    languages: { mr, en, "x-default": mr },
  };
}
