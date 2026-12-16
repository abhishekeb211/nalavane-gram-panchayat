import { headers } from "next/headers";
import type { Locale } from "./types";

export async function getPathname(): Promise<string> {
  const headerList = await headers();
  return headerList.get("x-pathname") || "/";
}

export async function getSearchString(): Promise<string> {
  const headerList = await headers();
  return headerList.get("x-search") || "";
}

export async function getLocale(): Promise<Locale> {
  const headerList = await headers();
  const path = headerList.get("x-pathname") || "/";
  if (path.startsWith("/staff") || path.startsWith("/en/staff")) return "mr";
  return headerList.get("x-locale") === "en" ? "en" : "mr";
}
