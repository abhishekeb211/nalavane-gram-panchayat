import type { Locale, LocalText } from "./types";

export const CONTENT_DATE = "2026-12-16";

export function tx(value: LocalText | undefined, locale: Locale): string {
  if (!value) return "";
  const chosen = value[locale]?.trim();
  if (chosen) return chosen;
  return value.mr?.trim() || value.en?.trim() || "";
}

export function englishMissing(value: LocalText | undefined): boolean {
  return !value?.en?.trim();
}

export function formatDate(iso: string, locale: Locale): string {
  if (!iso) return "";
  const day = iso.slice(0, 10);
  const date = new Date(`${day}T00:00:00+05:30`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === "mr" ? "mr-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function todayISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function manyParams(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export function snippet(text: string, max = 180): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

export function paragraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/** Drops the repeated official-photograph sentence so a section can state that caveat once. */
export function withoutRepeatedPhotoCaveat(caption: string): string {
  return caption
    .replace(/\s*This is a newspaper photograph, not an official Gram Panchayat photograph\./g, "")
    .replace(
      /\s*This is not an official Gram Panchayat photograph and not a beneficiary list\./g,
      " This is not a beneficiary list.",
    )
    .replace(/\s*This is not an official Gram Panchayat photograph\./g, "")
    .replace(/\s*हे वर्तमानपत्राचे छायाचित्र आहे, ग्रामपंचायतीचे अधिकृत छायाचित्र नाही\./g, "")
    .replace(
      /\s*हे ग्रामपंचायतीचे अधिकृत छायाचित्र नाही आणि लाभार्थी यादी नाही\./g,
      " लाभार्थी यादी नाही.",
    )
    .replace(/\s*हे ग्रामपंचायतीचे अधिकृत छायाचित्र नाही\./g, "")
    .replace(/\s+/g, " ")
    .trim();
}
