import fs from "node:fs";
import path from "node:path";
import type { z } from "zod";
import { mr } from "@/i18n/dictionaries/mr";
import { en } from "@/i18n/dictionaries/en";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import type { Locale } from "@/i18n/config";
import {
  FacilitiesSchema,
  FinanceSchema,
  GallerySchema,
  NoticesSchema,
  PanchayatSchema,
  RtiSchema,
  SchemesSchema,
  ServicesSchema,
  TourismSchema,
  TransparencySchema,
  VillageSchema,
  WaterStorySchema,
  WorksSchema,
} from "./schemas";

const liveDir = path.join(process.cwd(), "src", "data", "live");

function loadJson<T>(filename: string, schema: z.ZodType<T>): T {
  const full = path.join(liveDir, filename);
  return schema.parse(JSON.parse(fs.readFileSync(full, "utf8")));
}

export function getDictionary(lang: Locale): Dictionary {
  return lang === "en" ? en : mr;
}

export const getVillage = () => loadJson("village.json", VillageSchema);
export const getFacilities = () => loadJson("facilities.json", FacilitiesSchema);
export const getPanchayat = () => loadJson("panchayat.json", PanchayatSchema);
export const getServices = () => loadJson("services.json", ServicesSchema);
export const getSchemes = () => loadJson("schemes.json", SchemesSchema);
export const getWorks = () => loadJson("works.json", WorksSchema);
export const getFinance = () => loadJson("finance.json", FinanceSchema);
export const getNotices = () => loadJson("notices.json", NoticesSchema);
export const getRti = () => loadJson("rti.json", RtiSchema);
export const getTransparency = () => loadJson("transparency.json", TransparencySchema);
export const getWaterStory = () => loadJson("water-story.json", WaterStorySchema);
export const getTourism = () => loadJson("tourism.json", TourismSchema);
export const getGallery = () => loadJson("gallery.json", GallerySchema);
