import type { Locale } from "./config";

const DEV_DIGITS = "०१२३४५६७८९";

export function toDevanagariDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => DEV_DIGITS[Number(d)] ?? d);
}

export function formatDigits(value: string | number, lang: Locale): string {
  const s = String(value);
  return lang === "mr" ? toDevanagariDigits(s) : s;
}

export function formatNumber(value: number, lang: Locale): string {
  const formatted = new Intl.NumberFormat("en-IN").format(value);
  return lang === "mr" ? toDevanagariDigits(formatted) : formatted;
}

const MR_MONTHS = [
  "जानेवारी",
  "फेब्रुवारी",
  "मार्च",
  "एप्रिल",
  "मे",
  "जून",
  "जुलै",
  "ऑगस्ट",
  "सप्टेंबर",
  "ऑक्टोबर",
  "नोव्हेंबर",
  "डिसेंबर",
];

const EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatDate(iso: string | null | undefined, lang: Locale): string {
  if (!iso) return lang === "mr" ? "दिनांक उपलब्ध नाही" : "Date not available";
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return formatDigits(iso, lang);
  const year = Number(m[1]);
  const monthIdx = Number(m[2]) - 1;
  const day = Number(m[3]);
  if (monthIdx < 0 || monthIdx > 11) return formatDigits(iso, lang);
  if (lang === "mr") {
    return `${toDevanagariDigits(day)} ${MR_MONTHS[monthIdx]} ${toDevanagariDigits(year)}`;
  }
  return `${day} ${EN_MONTHS[monthIdx]} ${year}`;
}

export function formatBoardDate(raw: string, lang: Locale): string {
  if (!raw) return "—";
  return formatDigits(raw, lang);
}
