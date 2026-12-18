export type Locale = "mr" | "en";

export type PublishStatus = "draft" | "preview" | "published" | "archived";

export type WorkStatus = "planned" | "ongoing" | "complete";

export type DocCategory = "form" | "budget" | "report" | "tender" | "rti";

export type NoticeKind = "notice" | "gram-sabha" | "resolution";

export type StaffRole = "admin" | "publisher" | "reviewer";

export type LocalText = { mr: string; en: string };

export interface Notice {
  id: string;
  kind: NoticeKind;
  status: PublishStatus;
  sample: boolean;
  title: LocalText;
  summary: LocalText;
  body: LocalText;
  publishedOn: string;
  updatedAt: string;
  applicableDate: string;
  deadline: string;
  meetingDate: string;
  time: string;
  timeEn: string;
  timeIsSample: boolean;
  venue: LocalText;
  venueIsSample: boolean;
  agenda: LocalText[];
  channel?: "official" | "regional";
  sourceNote?: LocalText;
  filePath: string;
  photoPath: string;
  location: LocalText;
  approver: string;
}

export interface Work {
  id: string;
  status: PublishStatus;
  sample: boolean;
  title: LocalText;
  summary: LocalText;
  body: LocalText;
  publishedOn: string;
  updatedAt: string;
  category: string;
  workStatus: WorkStatus;
  progressNote: LocalText;
  displayStatus?: LocalText;
  approvedCost: string;
  filePath: string;
  photoPath: string;
  location: LocalText;
  approver: string;
}

export interface DocRecord {
  id: string;
  status: PublishStatus;
  sample: boolean;
  title: LocalText;
  summary: LocalText;
  body: LocalText;
  publishedOn: string;
  updatedAt: string;
  category: DocCategory;
  language: "mr" | "en" | "both";
  filePath: string;
  photoPath: string;
  location: LocalText;
  approver: string;
}

export interface ServiceCharter {
  time: LocalText;
  officer: LocalText;
  firstAppeal: LocalText;
  secondAppeal: LocalText;
  fee: LocalText;
  where: LocalText;
}

export interface Service {
  id: string;
  placeholder: boolean;
  title: LocalText;
  summary: LocalText;
  eligibility: LocalText;
  documents: LocalText[];
  otherItems: LocalText[];
  keywords: string[];
  updatedAt: string;
  charter?: ServiceCharter;
  notes?: LocalText[];
  showPortal?: boolean;
}

export interface AlertRecord {
  active: boolean;
  sample: boolean;
  noticeId: string;
  headline: LocalText;
  area: LocalText;
  date: string;
}

export interface Official {
  id: string;
  role: LocalText;
  name: string;
  status: "pending" | "published";
  updatedAt: string;
  approver: string;
}

export interface GroupRecord {
  id: string;
  name: LocalText;
  note: LocalText;
  status: "pending" | "published";
  updatedAt: string;
  approver: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: LocalText;
  approved: boolean;
  updatedAt: string;
  approver: string;
}

export interface Facility {
  id: string;
  name: LocalText;
  category: string;
  landmark: LocalText;
  coordinates: { lat: number; lng: number } | null;
  contact: string | null;
  distance: string | null;
  source?: LocalText;
  detail?: LocalText;
  status: "pending" | "published";
  updatedAt: string;
  approver: string;
}

export interface NearbyPlace {
  id: string;
  name: LocalText;
  category: string;
  distance: string | null;
  directionsUrl: string | null;
  hours: string | null;
  fee: string | null;
  accessibilityNote: LocalText | null;
  photoPath: string | null;
  approvedPhoto: boolean;
  status: "pending" | "published";
  updatedAt: string;
  approver: string;
}

export interface VillageData {
  updatedAt: string;
  about: LocalText;
  specialities: LocalText;
  officials: Official[];
  wards: GroupRecord[];
  committees: GroupRecord[];
  gallery: GalleryPhoto[];
}

export interface SearchLogEntry {
  q: string;
  key: string;
  count: number;
  lastResultCount: number;
  zeroCount: number;
  lastAt: string;
}

export interface SearchLog {
  entries: SearchLogEntry[];
}

export type SearchType =
  | "service"
  | "notice"
  | "gram-sabha"
  | "resolution"
  | "work"
  | "document"
  | "village"
  | "facility"
  | "place"
  | "contact"
  | "story"
  | "tourism"
  | "scheme";

export interface SearchHit {
  id: string;
  type: SearchType;
  title: string;
  snippet: string;
  date?: string;
  fileSize?: string;
  href: string;
  downloadHref?: string;
  statusKey?: string;
  statusLabel?: string;
}
