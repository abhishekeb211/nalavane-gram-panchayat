import fs from "fs";
import path from "path";
import { todayISO } from "./format";
import { SERVICE_CATALOG } from "./service-catalog";
import type {
  AlertRecord,
  DocRecord,
  Facility,
  NearbyPlace,
  Notice,
  Service,
  VillageData,
  Work,
} from "./types";

const contentDir = path.join(process.cwd(), "content");

function readJson<T>(name: string, fallback: T): T {
  try {
    return JSON.parse(fs.readFileSync(path.join(contentDir, name), "utf8")) as T;
  } catch {
    return fallback;
  }
}

function writeJson(name: string, data: unknown) {
  fs.mkdirSync(contentDir, { recursive: true });
  fs.writeFileSync(path.join(contentDir, name), `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

export function getNotices(): Notice[] {
  return readJson<Notice[]>("notices.json", []);
}

export function saveNotices(notices: Notice[]) {
  writeJson("notices.json", notices);
}

export function getWorks(): Work[] {
  return readJson<Work[]>("works.json", []);
}

export function saveWorks(works: Work[]) {
  writeJson("works.json", works);
}

export function getDocuments(): DocRecord[] {
  return readJson<DocRecord[]>("documents.json", []);
}

export function saveDocuments(documents: DocRecord[]) {
  writeJson("documents.json", documents);
}

export function getServices(): Service[] {
  return SERVICE_CATALOG;
}

export function getAlert(): AlertRecord {
  return readJson<AlertRecord>("alerts.json", {
    active: false,
    sample: true,
    noticeId: "",
    headline: { mr: "", en: "" },
    area: { mr: "", en: "" },
    date: "",
  });
}

export function saveAlert(alert: AlertRecord) {
  writeJson("alerts.json", alert);
}

export function getVillage(): VillageData {
  return readJson<VillageData>("village.json", {
    updatedAt: todayISO(),
    about: { mr: "", en: "" },
    specialities: { mr: "", en: "" },
    officials: [],
    wards: [],
    committees: [],
    gallery: [],
  });
}

export function getFacilities(): Facility[] {
  return readJson<Facility[]>("facilities.json", []);
}

export function getPlaces(): NearbyPlace[] {
  return readJson<NearbyPlace[]>("places.json", []);
}

export function mapPlaceChoices() {
  return getPlaces()
    .filter((place) => place.status === "published")
    .map((place) => ({
      id: place.id,
      name: place.name,
      directionsUrl: place.directionsUrl,
    }));
}

export function getNotice(id: string): Notice | undefined {
  return getNotices().find((notice) => notice.id === id);
}

export function getWork(id: string): Work | undefined {
  return getWorks().find((work) => work.id === id);
}

export function getDocument(id: string): DocRecord | undefined {
  return getDocuments().find((document) => document.id === id);
}

export function getService(id: string): Service | undefined {
  return getServices().find((service) => service.id === id);
}

export function isPublicStatus(status: string): boolean {
  return status === "published" || status === "archived";
}

export function isApprovedPublic(
  record: { sample?: boolean; approver?: string | null; status?: string | null },
  statuses: readonly string[],
): boolean {
  if (record.sample === true) return false;
  const approver = typeof record.approver === "string" ? record.approver.trim() : "";
  if (!approver) return false;
  return typeof record.status === "string" && statuses.includes(record.status);
}

function isOfficialNotice(notice: Notice, statuses: readonly string[]): boolean {
  if (notice.channel === "regional") return false;
  return isApprovedPublic(notice, statuses);
}

export function noticeEndDate(notice: Notice): string {
  if (notice.kind === "gram-sabha") return notice.meetingDate || notice.deadline || notice.applicableDate;
  return notice.deadline || notice.applicableDate;
}

export function isOldNotice(notice: Notice, today = todayISO()): boolean {
  if (notice.status === "archived") return true;
  if (notice.status !== "published") return false;
  const end = noticeEndDate(notice);
  return Boolean(end) && end < today;
}

export function currentNotices(today = todayISO()): Notice[] {
  return getNotices()
    .filter((notice) => isOfficialNotice(notice, ["published"]) && notice.kind === "notice" && !isOldNotice(notice, today))
    .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
}

export function upcomingMeetings(today = todayISO()): Notice[] {
  return getNotices()
    .filter((notice) => {
      if (!isOfficialNotice(notice, ["published"]) || notice.kind !== "gram-sabha") return false;
      if (!notice.meetingDate) return true;
      return notice.meetingDate >= today;
    })
    .sort((a, b) => a.meetingDate.localeCompare(b.meetingDate));
}

export function publishedResolutions(today = todayISO()): Notice[] {
  return getNotices()
    .filter((notice) => isOfficialNotice(notice, ["published"]) && notice.kind === "resolution" && !isOldNotice(notice, today))
    .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
}

export function archivedNotices(today = todayISO()): Notice[] {
  return getNotices()
    .filter((notice) => isOfficialNotice(notice, ["published", "archived"]) && isOldNotice(notice, today))
    .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
}

export function regionalNews(): Notice[] {
  return [];
}

export function publicWorks(): Work[] {
  return getWorks()
    .filter((work) => isApprovedPublic(work, ["published"]))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function publicDocuments(): DocRecord[] {
  return getDocuments()
    .filter((document) => isApprovedPublic(document, ["published"]))
    .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
}

export function upsertNotice(notice: Notice) {
  const all = getNotices();
  const index = all.findIndex((item) => item.id === notice.id);
  if (index >= 0) all[index] = notice;
  else all.push(notice);
  saveNotices(all);
}

export function upsertWork(work: Work) {
  const all = getWorks();
  const index = all.findIndex((item) => item.id === work.id);
  if (index >= 0) all[index] = work;
  else all.push(work);
  saveWorks(all);
}

export function upsertDocument(document: DocRecord) {
  const all = getDocuments();
  const index = all.findIndex((item) => item.id === document.id);
  if (index >= 0) all[index] = document;
  else all.push(document);
  saveDocuments(all);
}

export function villagePhotoExists(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", "images", "nalavane.jpg"));
}

export function fileSizeLabel(href: string): string | undefined {
  if (!href.startsWith("/")) return undefined;
  const publicRoot = path.resolve(process.cwd(), "public");
  const full = path.resolve(publicRoot, href.slice(1));
  if (!full.startsWith(publicRoot)) return undefined;
  try {
    const bytes = fs.statSync(full).size;
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  } catch {
    return undefined;
  }
}

export function cleanPublicPath(input: string, kind: "file" | "photo"): string | null {
  const trimmed = input.trim();
  if (!trimmed) return "";
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  if (withSlash.includes("..") || withSlash.includes("\\")) return null;
  const pattern =
    kind === "photo"
      ? /^\/(images|uploads)\/[A-Za-z0-9._/-]+$/
      : /^\/(documents|uploads)\/[A-Za-z0-9._/-]+$/;
  if (!pattern.test(withSlash)) return null;
  return withSlash;
}

export function activeAlert() {
  const alert = getAlert();
  const headline = typeof alert.headline?.mr === "string" ? alert.headline.mr.trim() : "";
  if (!alert.active || alert.sample === true || !headline) return null;
  const notice = alert.noticeId ? getNotice(alert.noticeId) : undefined;
  if (alert.noticeId && (!notice || notice.channel === "regional" || !isApprovedPublic(notice, ["published", "archived"]))) return null;
  return { alert, notice };
}
