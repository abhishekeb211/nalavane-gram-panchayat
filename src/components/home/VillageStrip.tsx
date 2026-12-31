"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Award, Home, Map, Users } from "lucide-react";
import { localePath, pickText, type Locale, type LocalizedText } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/mr";

export interface SnapshotStat {
  id: string;
  valueMr: string;
  valueEn: string;
  label: LocalizedText;
  note: LocalizedText;
}

const ACCENTS = [
  { bar: "bg-[#10B981]", iconBg: "bg-[#ECFDF5] text-[#047857]", Icon: Users },
  { bar: "bg-[#0EA5E9]", iconBg: "bg-[#E0F2FE] text-[#0369A1]", Icon: Home },
  { bar: "bg-[#F59E0B]", iconBg: "bg-[#FEF3C7] text-[#92400E]", Icon: Map },
  { bar: "bg-[#14B8A6]", iconBg: "bg-[#CCFBF1] text-[#0F766E]", Icon: Award },
];

export function VillageStrip({
  lang,
  dict,
  census,
  brief,
}: {
  lang: Locale;
  dict: Dictionary;
  census: SnapshotStat[];
  brief: SnapshotStat[];
}) {
  const [source, setSource] = useState<"census" | "brief">("census");
  const rows = source === "census" ? census : brief;

  return (
    <section className="sm-container py-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-[#0F172A] sm:text-4xl">
            {dict.home.villageTitle}
          </h2>
          <p className="mt-1 text-sm text-[#334155] sm:text-base">{dict.home.villageSubtitle}</p>
        </div>

        <div className="inline-flex rounded-full border border-[#CBD5E1] bg-[#F1F5F9] p-1" role="group">
          <button
            type="button"
            onClick={() => setSource("census")}
            aria-pressed={source === "census"}
            className={`min-h-[38px] rounded-full px-4 text-xs font-bold transition ${
              source === "census"
                ? "bg-[#047857] text-white shadow-sm"
                : "text-[#334155] hover:text-[#0F172A]"
            }`}
          >
            {dict.home.tabCensus}
          </button>
          <button
            type="button"
            onClick={() => setSource("brief")}
            aria-pressed={source === "brief"}
            className={`min-h-[38px] rounded-full px-4 text-xs font-bold transition ${
              source === "brief"
                ? "bg-[#047857] text-white shadow-sm"
                : "text-[#334155] hover:text-[#0F172A]"
            }`}
          >
            {dict.home.tabBrief}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={source}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {rows.map((item, idx) => {
            const accent = ACCENTS[idx % ACCENTS.length];
            const Icon = accent.Icon;
            return (
              <div key={item.id} className="sm-card relative flex flex-col justify-between gap-2 overflow-hidden p-5">
                <span className={`absolute inset-x-0 top-0 h-1.5 ${accent.bar}`} aria-hidden="true" />
                <div className="flex items-start justify-between gap-2 pt-1">
                  <div className="tabular-nums font-sans text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                    {lang === "mr" ? item.valueMr : item.valueEn}
                  </div>
                  <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accent.iconBg}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="text-sm font-bold text-[#065F46]">{pickText(item.label, lang)}</div>
                <div className="text-xs text-[#334155]">{pickText(item.note, lang)}</div>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      <div className="mt-5">
        <a
          href={localePath(lang, "/gaav")}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#047857] underline-offset-4 hover:underline"
        >
          <span>{dict.home.villageCta}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
