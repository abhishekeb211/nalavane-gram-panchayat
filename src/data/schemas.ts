import { z } from "zod";

export const LocalizedTextSchema = z.object({
  mr: z.string(),
  en: z.string().optional(),
});

export const VillageSchema = z.object({
  updatedAt: z.string(),
  name: LocalizedTextSchema,
  place: LocalizedTextSchema,
  established: z.object({ iso: z.string(), display: LocalizedTextSchema, source: LocalizedTextSchema }),
  summary: z.object({ about: LocalizedTextSchema, specialities: LocalizedTextSchema }),
  office: z.object({
    address: LocalizedTextSchema,
    email: z.string(),
    emailNote: LocalizedTextSchema,
    stdCodeNote: LocalizedTextSchema,
    mapQuery: z.string(),
    googleMapsUrl: z.string(),
    coordinates: z.object({ lat: z.number(), lng: z.number() }),
    phone: z.string(),
    officeHours: LocalizedTextSchema,
  }),
  officialPortals: z.object({
    aapleSarkar: z.string(),
    aapleSarkarCitizenServices: z.string(),
    eGramSwaraj: z.string(),
    puneZillaParishad: z.string(),
    civilRegistrationSystem: z.string(),
    namoShetkari: z.string(),
    aapleSarkarHelpline: z.string(),
  }),
  codes: z.array(z.object({ label: LocalizedTextSchema, value: z.string() })),
  censusSnapshot: z.array(z.object({ id: z.string(), valueMr: z.string(), valueEn: z.string(), label: LocalizedTextSchema, note: LocalizedTextSchema })),
  briefSnapshot: z.array(z.object({ id: z.string(), valueMr: z.string(), valueEn: z.string(), label: LocalizedTextSchema, note: LocalizedTextSchema })),
  demographics: z.object({
    total: z.number(),
    male: z.number(),
    female: z.number(),
    sexRatio: z.number(),
    talukaSexRatio: z.number(),
    districtSexRatio: z.number(),
    children0to6: z.number(),
    sc: z.number(),
    scPct: z.number(),
    st: z.number(),
    stPct: z.number(),
    literacyPct: z.number(),
    maleLiteracyPct: z.number(),
    femaleLiteracyPct: z.number(),
    workers: z.number(),
    workersPct: z.number(),
    nonResidentEstimate: z.number(),
    modelEstimate2026: z.string(),
  }),
  landUse: z.array(z.object({ id: z.string(), ha: z.number(), pct: z.number(), label: LocalizedTextSchema })),
  profileSections: z.array(z.object({ id: z.string(), title: LocalizedTextSchema, body: LocalizedTextSchema })),
  conflicts: z.array(z.object({ metric: LocalizedTextSchema, official: LocalizedTextSchema, brief: LocalizedTextSchema })),
  hamlets18: z.array(LocalizedTextSchema),
  householdBaseline: z.object({
    total: z.number(),
    apl: z.number(),
    bpl: z.number(),
    zones: z.array(z.object({ place: LocalizedTextSchema, households: z.number() })),
  }),
  neighbouringPlaces: z.array(
    z.object({
      id: z.string(),
      name: LocalizedTextSchema,
      distance: z.string().nullable(),
      directionsUrl: z.string(),
      accessibilityNote: LocalizedTextSchema,
      straightLineKm: z.number().nullable(),
      bearingDeg: z.number().nullable(),
      direction: LocalizedTextSchema.nullable(),
    }),
  ),
});

export const FacilitiesSchema = z.object({
  updatedAt: z.string(),
  items: z.array(
    z.object({
      id: z.string(),
      name: LocalizedTextSchema,
      category: LocalizedTextSchema,
      landmark: LocalizedTextSchema,
      source: LocalizedTextSchema,
      detail: LocalizedTextSchema,
      updatedAt: z.string(),
    }),
  ),
});

export const BoardRowSchema = z.object({
  n: z.number(),
  name: LocalizedTextSchema,
  from: z.string(),
  to: z.string(),
  note: LocalizedTextSchema.optional(),
});

export const PanchayatSchema = z.object({
  updatedAt: z.string(),
  established: LocalizedTextSchema,
  currentOfficials: z.array(z.object({ name: LocalizedTextSchema, role: LocalizedTextSchema, phone: z.string().optional() })),
  wardMembers: z.array(z.object({ ward: z.number(), name: LocalizedTextSchema, phone: z.string().optional() })),
  staff: z.array(z.object({ name: LocalizedTextSchema, role: LocalizedTextSchema, phone: z.string().optional() })),
  committees: z.array(z.object({ id: z.string(), name: LocalizedTextSchema, status: z.enum(["published", "partial", "pending"]), note: LocalizedTextSchema })),
  datedPressRecords: z.array(z.object({ id: z.string(), title: LocalizedTextSchema, body: LocalizedTextSchema })),
  officeBoards: z.object({
    image: z.string(),
    establishedDate: z.string(),
    establishedDisplay: LocalizedTextSchema,
    title: LocalizedTextSchema,
    note: LocalizedTextSchema,
    sarpanchTerms: z.array(BoardRowSchema),
    gramSevakTerms: z.array(BoardRowSchema),
  }),
  verificationChecklist: z.array(LocalizedTextSchema),
});

export const ServiceCharterSchema = z.object({
  time: LocalizedTextSchema,
  officer: LocalizedTextSchema,
  firstAppeal: LocalizedTextSchema,
  secondAppeal: LocalizedTextSchema,
  fee: LocalizedTextSchema,
  where: LocalizedTextSchema,
});

export const ServicesSchema = z.object({
  updatedAt: z.string(),
  items: z.array(
    z.object({
      id: z.string(),
      placeholder: z.boolean(),
      title: LocalizedTextSchema,
      summary: LocalizedTextSchema,
      eligibility: LocalizedTextSchema,
      documents: z.array(LocalizedTextSchema),
      otherItems: z.array(LocalizedTextSchema),
      keywords: z.array(z.string()),
      updatedAt: z.string(),
      charter: ServiceCharterSchema.optional(),
      notes: z.array(LocalizedTextSchema).optional(),
      icon: z.string(),
      applyLinks: z.array(z.string()),
    }),
  ),
  portalAndRevenueNotes: z.array(LocalizedTextSchema),
});

export const SchemesSchema = z.object({
  updatedAt: z.string(),
  intro: LocalizedTextSchema,
  groups: z.array(z.object({ id: z.string(), title: LocalizedTextSchema, items: z.array(LocalizedTextSchema) })),
  beneficiaries: z.array(z.object({ scheme: LocalizedTextSchema, year: z.string(), count: z.number() })),
  samruddhaAbhiyan: z.object({
    sourcePdf: z.string(),
    link: z.string(),
    title: LocalizedTextSchema,
    resolution: LocalizedTextSchema,
    until: LocalizedTextSchema,
    bands: LocalizedTextSchema,
    item: LocalizedTextSchema,
    marks: LocalizedTextSchema,
    score: LocalizedTextSchema,
    totalMarks: z.string(),
    populationBandNote: LocalizedTextSchema,
    pillars: z.array(z.object({ id: z.string(), serial: z.number(), marks: z.number(), title: LocalizedTextSchema })),
  }),
});

export const WorksSchema = z.object({
  updatedAt: z.string(),
  items: z.array(
    z.object({
      id: z.string(),
      title: LocalizedTextSchema,
      summary: LocalizedTextSchema,
      body: LocalizedTextSchema,
      category: z.string(),
      workStatus: z.enum(["planned", "ongoing", "completed"]),
      displayStatus: LocalizedTextSchema,
      progressNote: LocalizedTextSchema,
      approvedCost: z.string(),
      location: LocalizedTextSchema,
      publishedOn: z.string(),
      updatedAt: z.string(),
      sourceLabel: LocalizedTextSchema,
    }),
  ),
  mgnregaNote: z.object({ id: z.string(), title: LocalizedTextSchema, body: LocalizedTextSchema }),
  gpdpNote: z.object({ id: z.string(), title: LocalizedTextSchema, body: LocalizedTextSchema }),
  briefWorksNote: z.object({ title: LocalizedTextSchema, summary: LocalizedTextSchema }),
  briefHighlights: z.array(z.object({ id: z.string(), status: z.enum(["planned", "ongoing", "completed", "brief"]), title: LocalizedTextSchema, source: LocalizedTextSchema })),
});

export const FinanceSchema = z.object({
  updatedAt: z.string(),
  monthlyAccounts: z.array(z.object({ month: z.string(), receipts: z.string(), expenditure: z.string(), note: LocalizedTextSchema.optional() })),
  grants: z.array(z.object({ title: LocalizedTextSchema, year: z.string(), amount: z.string() })),
  welfareAllocations: z.array(z.object({ id: z.string(), pct: z.number(), title: LocalizedTextSchema, rule: LocalizedTextSchema, amount: z.string() })),
  taxInfo: z.object({ sources: LocalizedTextSchema, onlineQrStatus: z.enum(["published", "pending"]), note: LocalizedTextSchema }),
  eGramSwarajUrl: z.string(),
});

export const NoticesSchema = z.object({
  updatedAt: z.string(),
  urgentAlert: z.object({ headline: LocalizedTextSchema, href: z.string().optional(), date: z.string().optional() }).nullable(),
  officialNotices: z.array(
    z.object({
      id: z.string(),
      title: LocalizedTextSchema,
      summary: LocalizedTextSchema,
      body: LocalizedTextSchema,
      publishedOn: z.string(),
      deadline: z.string().optional(),
      archived: z.boolean().optional(),
    }),
  ),
  gramSabhas: z.array(
    z.object({
      id: z.string(),
      title: LocalizedTextSchema,
      meetingDate: z.string(),
      time: LocalizedTextSchema,
      venue: LocalizedTextSchema,
      agenda: z.array(LocalizedTextSchema),
    }),
  ),
  regionalPress: z.array(
    z.object({
      id: z.string(),
      title: LocalizedTextSchema,
      summary: LocalizedTextSchema,
      body: LocalizedTextSchema,
      sourceNote: LocalizedTextSchema,
      publishedOn: z.string(),
      updatedAt: z.string(),
      location: LocalizedTextSchema,
    }),
  ),
});

export const RtiSchema = z.object({
  updatedAt: z.string(),
  pio: z.object({ name: LocalizedTextSchema, designation: LocalizedTextSchema, contact: z.string().optional() }).nullable(),
  firstAppellate: z.object({ name: LocalizedTextSchema, designation: LocalizedTextSchema, contact: z.string().optional() }).nullable(),
  actInfo: LocalizedTextSchema,
  feeNote: LocalizedTextSchema,
  disclosures: z.array(z.object({ id: z.string(), section: z.string(), title: LocalizedTextSchema, status: z.enum(["published", "partial", "pending"]), href: z.string() })),
});

export const TransparencySchema = z.object({
  updatedAt: z.string(),
  grReference: z.object({ number: z.string(), date: z.string(), item: z.string(), campaignEnds: z.string() }),
  items: z.array(
    z.object({
      id: z.string(),
      serial: z.number(),
      title: LocalizedTextSchema,
      status: z.enum(["published", "partial", "pending"]),
      lastUpdated: z.string().nullable(),
      href: z.string(),
      note: LocalizedTextSchema,
    }),
  ),
});

export const WaterStorySchema = z.object({
  updatedAt: z.string(),
  pressNote: LocalizedTextSchema,
  steps: z.array(z.object({ id: z.string(), title: LocalizedTextSchema, body: LocalizedTextSchema })),
  tanks: z.array(z.object({ id: z.string(), name: LocalizedTextSchema, activeMonths: z.number(), badge: LocalizedTextSchema, detail: LocalizedTextSchema })),
  structures: z.array(z.object({ value: z.number(), label: LocalizedTextSchema, source: LocalizedTextSchema })),
  handpumpsSummary: z.object({ total: z.number(), closed: z.number(), working: z.number(), workingPlaces: LocalizedTextSchema }),
  hamletWaterZones: z.array(z.object({ id: z.string(), place: LocalizedTextSchema, households: z.number(), status: z.enum(["ok", "partial", "none"]), summary: LocalizedTextSchema })),
  acuteScarcityHamlets: z.array(z.object({ place: LocalizedTextSchema, note: LocalizedTextSchema })),
  mahajalNote: LocalizedTextSchema,
  cards: z.array(
    z.object({
      id: z.string(),
      title: LocalizedTextSchema,
      body: LocalizedTextSchema,
      source: LocalizedTextSchema,
      date: z.string(),
      embedUrl: z.string().optional(),
      watchUrl: z.string().optional(),
      image: z.string().nullable(),
    }),
  ),
});

export const TourismSchema = z.object({
  updatedAt: z.string(),
  outsideNote: LocalizedTextSchema,
  inNalavane: z.array(z.object({ id: z.string(), title: LocalizedTextSchema, body: LocalizedTextSchema, source: LocalizedTextSchema, date: z.string(), note: LocalizedTextSchema, image: z.string().nullable() })),
  nearbyJunnar: z.array(z.object({ id: z.string(), title: LocalizedTextSchema, body: LocalizedTextSchema, source: LocalizedTextSchema, date: z.string(), note: LocalizedTextSchema })),
  junnarImages: z.array(z.object({ src: z.string(), alt: LocalizedTextSchema })),
  localFlora: z.array(z.object({ title: LocalizedTextSchema, body: LocalizedTextSchema })),
});

export const GallerySchema = z.object({
  updatedAt: z.string(),
  items: z.array(
    z.object({
      id: z.string(),
      category: z.enum(["village-reference", "press", "video"]),
      src: z.string(),
      width: z.number(),
      height: z.number(),
      title: LocalizedTextSchema,
      alt: LocalizedTextSchema,
      caption: LocalizedTextSchema,
      credit: z.string(),
      sourceUrl: z.string(),
    }),
  ),
});
