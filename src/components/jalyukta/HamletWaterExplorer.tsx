"use client";

import { useState } from "react";
import { pickText, type Locale, type LocalizedText } from "@/i18n/config";
import { formatNumber } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { StatusPill } from "../ui/StatusPill";

export interface HamletWaterZone {
  id: string;
  place: LocalizedText;
  households: number;
  status: "ok" | "partial" | "none";
  summary: LocalizedText;
}

export function HamletWaterExplorer({
  lang,
  dict,
  zones,
}: {
  lang: Locale;
  dict: Dictionary;
  zones: HamletWaterZone[];
}) {
  const [filter, setFilter] = useState<"all" | "ok" | "partial" | "none">("all");
  const visible = filter === "all" ? zones : zones.filter((z) => z.status === filter);

  const buttons: { id: typeof filter; label: string }[] = [
    { id: "all", label: dict.jalyukta.filterAll },
    { id: "ok", label: dict.jalyukta.filterOk },
    { id: "partial", label: dict.jalyukta.filterPartial },
    { id: "none", label: dict.jalyukta.filterNone },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="group">
        {buttons.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setFilter(b.id)}
            aria-pressed={filter === b.id}
            className={`min-h-[40px] rounded-full px-4 text-xs font-bold transition ${
              filter === b.id
                ? "bg-[#0369A1] text-white shadow-sm"
                : "border border-[#CBD5E1] bg-[#F1F5F9] text-[#0F172A] hover:border-[#0369A1] hover:bg-[#E0F2FE]"
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((z) => (
          <li key={z.id} className="sm-card flex flex-col justify-between gap-3 p-5 transition hover:border-[#0EA5E9]">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <StatusPill
                  kind={z.status === "ok" ? "ok" : z.status === "partial" ? "partialWater" : "noWater"}
                  dict={dict}
                />
                <span className="tabular-nums text-xs font-bold text-[#334155]">
                  {formatNumber(z.households, lang)}{" "}
                  {lang === "mr" ? "कुटुंबे" : "hh"}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">{pickText(z.place, lang)}</h3>
              <p className="text-xs leading-relaxed text-[#334155]">{pickText(z.summary, lang)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
