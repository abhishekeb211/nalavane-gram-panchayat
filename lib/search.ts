import { fileSizeLabel, getDocuments, getFacilities, getNotices, getPlaces, getServices, getVillage, getWorks, isPublicStatus } from "./content";
import { snippet, tx } from "./format";
import { docCategoryLabel, searchTypeLabel, workStatusLabel } from "./i18n";
import { DATED_RECORDS, PROFILE_BLOCKS, SCHEME_GROUPS, SCHEME_INTRO } from "./profile";
import { localeHref } from "./site";
import type { Locale, SearchHit, SearchType } from "./types";

const SYNONYM_GROUPS = [
  ["जन्म दाखला", "birth certificate", "birth"],
  ["मृत्यू दाखला", "death certificate", "death"],
  ["विवाह नोंदणी", "marriage certificate", "marriage registration", "marriage"],
  ["ग्रामसभा", "gram sabha", "gramsabha"],
  ["निविदा", "tender", "tenders"],
  ["नमुना 8", "नमुना ८", "namuna 8", "namuna8"],
  ["नळवणे", "nalavane", "nalawane"],
  ["412410", "pin 412410", "पिन 412410"],
  ["खंडेराय", "khanderay", "khanderao", "कुलस्वामी"],
  ["मनरेगा", "mgnrega", "mnrega"],
  ["pmay", "पीएमआय", "प्रधानमंत्री आवास"],
  ["लाडकी बहीण", "ladki bahin"],
];

function norm(value: string): string {
  return value.toLowerCase().replace(/[“”"'’]/g, "").replace(/\s+/g, " ").trim();
}

function expand(query: string): string[] {
  const q = norm(query);
  const terms = new Set<string>([q]);
  for (const group of SYNONYM_GROUPS) {
    const lowered = group.map(norm);
    if (lowered.some((term) => q.includes(term))) {
      lowered.forEach((term) => terms.add(term));
    }
  }
  return [...terms].filter((term) => term.length >= 2);
}

function hay(parts: Array<string | undefined>): string {
  return norm(parts.filter(Boolean).join(" "));
}

function hitMatches(text: string, query: string): boolean {
  const terms = expand(query);
  if (terms.some((term) => text.includes(term))) return true;
  const words = norm(query)
    .split(" ")
    .filter((word) => word.length >= 3);
  return words.length > 0 && words.every((word) => text.includes(word));
}

const VILLAGE_SECTIONS = [
  { id: "about", mr: "गावाची माहिती", en: "About the village" },
  { id: "officials", mr: "पदाधिकारी", en: "Office bearers" },
  { id: "wards", mr: "प्रभाग", en: "Wards" },
  { id: "committees", mr: "समित्या", en: "Committees" },
  { id: "facilities", mr: "सुविधा", en: "Facilities" },
  { id: "places", mr: "जवळची ठिकाणे", en: "Nearby places" },
  { id: "specialities", mr: "गावाची वैशिष्ट्ये", en: "Village specialities" },
  { id: "gallery", mr: "फोटो आणि आकृत्या", en: "Photos and graphics" },
];

const CONTACT_LABELS = [
  { id: "address", mr: "पत्ता", en: "Address", extra: "office address कार्यालय" },
  { id: "hours", mr: "कार्यालय वेळ", en: "Office hours", extra: "hours वेळ" },
  { id: "call-office", mr: "कार्यालयाला कॉल करा", en: "Call the office", extra: "phone दूरध्वनी contact संपर्क" },
  { id: "directions", mr: "दिशा मिळवा", en: "Get directions", extra: "map directions नकाशा" },
  { id: "grievance", mr: "तक्रार", en: "Grievance", extra: "complaint" },
];

export function searchContent(
  query: string,
  locale: Locale,
  types: string[],
  status: string,
): SearchHit[] {
  const q = query.trim();
  if (!q) return [];
  const hits: SearchHit[] = [];

  for (const service of getServices()) {
    hits.push({
      id: service.id,
      type: "service",
      title: tx(service.title, locale),
      snippet: snippet(tx(service.summary, locale)),
      date: service.updatedAt,
      href: localeHref(locale, `/services/${service.id}`),
      statusKey: "",
    });
    const text = hay([
      service.title.mr,
      service.title.en,
      service.summary.mr,
      service.summary.en,
      service.eligibility.mr,
      service.eligibility.en,
      ...service.documents.flatMap((item) => [item.mr, item.en]),
      ...service.otherItems.flatMap((item) => [item.mr, item.en]),
      ...service.keywords,
    ]);
    if (!hitMatches(text, q)) hits.pop();
  }

  for (const notice of getNotices()) {
    if (!isPublicStatus(notice.status)) continue;
    const type: SearchType =
      notice.kind === "gram-sabha" ? "gram-sabha" : notice.kind === "resolution" ? "resolution" : "notice";
    const statusKey = notice.status === "archived" ? "archived" : "";
    hits.push({
      id: notice.id,
      type,
      title: tx(notice.title, locale),
      snippet: snippet(tx(notice.summary, locale)),
      date: notice.publishedOn,
      href: localeHref(locale, `/notices/${notice.id}`),
      downloadHref: notice.filePath && fileSizeLabel(notice.filePath) ? notice.filePath : undefined,
      statusKey,
      statusLabel: statusKey === "archived" ? (locale === "en" ? "Archived" : "संग्रह") : undefined,
    });
    const text = hay([
      notice.title.mr,
      notice.title.en,
      notice.summary.mr,
      notice.summary.en,
      notice.body.mr,
      notice.body.en,
      notice.kind,
      notice.location.mr,
      notice.location.en,
      ...notice.agenda.flatMap((item) => [item.mr, item.en]),
    ]);
    if (!hitMatches(text, q)) hits.pop();
  }

  for (const work of getWorks()) {
    if (work.status !== "published") continue;
    hits.push({
      id: work.id,
      type: "work",
      title: tx(work.title, locale),
      snippet: snippet(tx(work.summary, locale)),
      date: work.updatedAt,
      href: localeHref(locale, `/works/${work.id}`),
      statusKey: work.workStatus,
      statusLabel: workStatusLabel(work.workStatus, locale),
    });
    const text = hay([
      work.title.mr,
      work.title.en,
      work.summary.mr,
      work.summary.en,
      work.body.mr,
      work.body.en,
      work.location.mr,
      work.location.en,
      work.progressNote.mr,
      work.progressNote.en,
      work.workStatus,
      workStatusLabel(work.workStatus, "mr"),
      workStatusLabel(work.workStatus, "en"),
    ]);
    if (!hitMatches(text, q)) hits.pop();
  }

  for (const document of getDocuments()) {
    if (document.status !== "published") continue;
    const size = document.filePath ? fileSizeLabel(document.filePath) : undefined;
    hits.push({
      id: document.id,
      type: "document",
      title: tx(document.title, locale),
      snippet: snippet(tx(document.summary, locale)),
      date: document.publishedOn,
      fileSize: size,
      href: localeHref(locale, `/documents/${document.id}`),
      downloadHref: size ? document.filePath : undefined,
      statusKey: "",
    });
    const text = hay([
      document.title.mr,
      document.title.en,
      document.summary.mr,
      document.summary.en,
      document.body.mr,
      document.body.en,
      document.category,
      docCategoryLabel(document.category, "mr"),
      docCategoryLabel(document.category, "en"),
    ]);
    if (!hitMatches(text, q)) hits.pop();
  }

  const village = getVillage();
  for (const section of VILLAGE_SECTIONS) {
    const aboutBits =
      section.id === "about"
        ? [village.about.mr, village.about.en]
        : section.id === "specialities"
          ? [village.specialities.mr, village.specialities.en]
          : [];
    const text = hay([section.mr, section.en, ...aboutBits]);
    if (!hitMatches(text, q)) continue;
    hits.push({
      id: `village-${section.id}`,
      type: "village",
      title: locale === "en" ? section.en : section.mr,
      snippet: snippet(locale === "en" ? section.en : section.mr),
      date: village.updatedAt,
      href: localeHref(locale, `/village#${section.id}`),
    });
  }

  for (const facility of getFacilities()) {
    if (facility.status !== "published" || !facility.name.mr.trim()) continue;
    const text = hay([facility.name.mr, facility.name.en, facility.category, facility.landmark.mr, facility.landmark.en]);
    if (!hitMatches(text, q)) continue;
    hits.push({
      id: facility.id,
      type: "facility",
      title: tx(facility.name, locale),
      snippet: snippet(tx(facility.landmark, locale) || facility.category),
      date: facility.updatedAt,
      href: localeHref(locale, "/village#facilities"),
    });
  }

  for (const place of getPlaces()) {
    if (place.status !== "published" || !place.name.mr.trim()) continue;
    const text = hay([place.name.mr, place.name.en, place.category, place.distance ?? ""]);
    if (!hitMatches(text, q)) continue;
    hits.push({
      id: place.id,
      type: "place",
      title: tx(place.name, locale),
      snippet: snippet(place.category),
      date: place.updatedAt,
      href: localeHref(locale, "/village#places"),
    });
  }

  for (const block of [...PROFILE_BLOCKS, ...DATED_RECORDS]) {
    const text = hay([block.title.mr, block.title.en, block.body.mr, block.body.en]);
    if (!hitMatches(text, q)) continue;
    const type: SearchType = block.href.startsWith("/works") ? "work" : block.href.startsWith("/notices") ? "notice" : "village";
    hits.push({
      id: block.id,
      type,
      title: locale === "en" ? block.title.en : block.title.mr,
      snippet: snippet(locale === "en" ? block.body.en : block.body.mr),
      href: localeHref(locale, block.href),
    });
  }

  const schemeText = hay([
    SCHEME_INTRO.mr,
    SCHEME_INTRO.en,
    ...SCHEME_GROUPS.flatMap((group) => [group.title.mr, group.title.en, ...group.items.flatMap((item) => [item.mr, item.en])]),
  ]);
  if (hitMatches(schemeText, q)) {
    hits.push({
      id: "schemes-profile",
      type: "service",
      title: locale === "en" ? "Government schemes" : "शासकीय योजना",
      snippet: snippet(locale === "en" ? SCHEME_INTRO.en : SCHEME_INTRO.mr),
      href: localeHref(locale, "/services/schemes"),
    });
  }

  for (const label of CONTACT_LABELS) {
    const text = hay([label.mr, label.en, label.extra]);
    if (!hitMatches(text, q)) continue;
    hits.push({
      id: `contact-${label.id}`,
      type: "contact",
      title: locale === "en" ? label.en : label.mr,
      snippet: snippet(locale === "en" ? "Contact the Gram Panchayat office." : "ग्रामपंचायत कार्यालयाशी संपर्क."),
      href: localeHref(locale, `/contact#${label.id}`),
    });
  }

  const typeSet = new Set(types);
  return hits.filter((item) => {
    if (typeSet.size > 0 && !typeSet.has(item.type)) return false;
    if (status && item.statusKey !== status) return false;
    return true;
  });
}

export function describeHit(hit: SearchHit, locale: Locale): string {
  return searchTypeLabel(hit.type, locale);
}
