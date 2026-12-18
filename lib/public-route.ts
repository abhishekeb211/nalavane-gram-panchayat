import type { Metadata } from "next";
import { isApprovedPublic } from "./content";
import { snippet } from "./format";
import type { DocRecord, Locale, Notice, Work } from "./types";

/**
 * Uses `isApprovedPublic` (sample is not true, approver is non-empty, status is
 * one of the allowed values). Regional notices are rejected here because that
 * helper does not look at channel. Archived notices stay allowed so the archive
 * can open them. Works and documents stay published-only.
 */
export function isPublicNotice(notice: Notice | undefined): notice is Notice {
  if (!notice || notice.channel === "regional") return false;
  return isApprovedPublic(notice, ["published", "archived"]);
}

export function isPublicWork(work: Work | undefined): work is Work {
  if (!work) return false;
  return isApprovedPublic(work, ["published"]);
}

export function isPublicDocument(document: DocRecord | undefined): document is DocRecord {
  if (!document) return false;
  return isApprovedPublic(document, ["published"]);
}

/** Generic title and description for a record that is not on the public site. */
export function notFoundMetadata(locale: Locale): Metadata {
  if (locale === "en") {
    return {
      title: "Page not found",
      description: "That page is not available on the Nalavane Gram Panchayat website, Junnar, Pune.",
    };
  }
  return {
    title: "पान सापडले नाही",
    description: "हे पान नळवणे ग्रामपंचायत, तालुका जुन्नर, जिल्हा पुणे या संकेतस्थळावर उपलब्ध नाही.",
  };
}

/** Keeps the Gram Panchayat and place in the description even when the lead is long. */
export function publicRecordDescription(locale: Locale, lead: string): string {
  const place =
    locale === "en"
      ? "Nalavane Gram Panchayat, Junnar, Pune."
      : "नळवणे ग्रामपंचायत, तालुका जुन्नर, जिल्हा पुणे.";
  const text = lead.replace(/\s+/g, " ").trim();
  if (!text) return place;
  const room = 170 - place.length - 1;
  if (text.length <= room) return `${text} ${place}`;
  return `${snippet(text, Math.max(room, 24))} ${place}`;
}
