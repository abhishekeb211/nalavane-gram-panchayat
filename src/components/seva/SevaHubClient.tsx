"use client";

import { useState } from "react";
import { ArrowRight, CheckSquare, ShieldAlert, Square } from "lucide-react";
import { localePath, pickText, type Locale, type LocalizedText } from "@/i18n/config";
import { formatDigits } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { PrintButton } from "../ui/PrintButton";
import { ExternalAction } from "../ui/ExternalAction";
import { PendingPanel } from "../ui/PendingPanel";
import { ServiceIconBadge } from "../ui/DaylightGraphics";

export interface SevaItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  eligibility: LocalizedText;
  documents: LocalizedText[];
  charter?: {
    time: LocalizedText;
    fee: LocalizedText;
    officer: LocalizedText;
    firstAppeal: LocalizedText;
    secondAppeal: LocalizedText;
    where: LocalizedText;
  };
}

export interface SchemeGroup {
  id: string;
  title: LocalizedText;
  items: LocalizedText[];
}

export interface AbhiyanData {
  link: string;
  title: LocalizedText;
  resolution: LocalizedText;
  until: LocalizedText;
  item: LocalizedText;
  totalMarks: string;
  populationBandNote: LocalizedText;
  pillars: { id: string; serial: number; marks: number; title: LocalizedText }[];
}

export function SevaHubClient({
  lang,
  dict,
  services,
  portalNotes,
  schemeIntro,
  schemeGroups,
  abhiyan,
}: {
  lang: Locale;
  dict: Dictionary;
  services: SevaItem[];
  portalNotes: LocalizedText[];
  schemeIntro: LocalizedText;
  schemeGroups: SchemeGroup[];
  abhiyan: AbhiyanData;
}) {
  const [tab, setTab] = useState<"services" | "charter" | "schemes" | "revenue">("services");
  const [schemeFilter, setSchemeFilter] = useState("all");

  const tabs: { id: typeof tab; label: string }[] = [
    { id: "services", label: dict.seva.tabServices },
    { id: "charter", label: dict.seva.tabCharter },
    { id: "schemes", label: dict.seva.tabSchemes },
    { id: "revenue", label: dict.seva.tabRevenue },
  ];

  const charterRows = services.filter((s) => Boolean(s.charter));
  const visibleGroups =
    schemeFilter === "all" ? schemeGroups : schemeGroups.filter((g) => g.id === schemeFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 rounded-full border border-[#CBD5E1] bg-[#F1F5F9] p-1.5" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`min-h-[42px] rounded-full px-4 py-1.5 text-sm font-bold transition ${
              tab === t.id
                ? "bg-[#047857] text-white shadow-sm"
                : "text-[#334155] hover:bg-white hover:text-[#0F172A]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "services" ? (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((svc) => (
            <li key={svc.id}>
              <a
                href={localePath(lang, svc.id === "schemes" ? "/seva" : `/seva/${svc.id}`)}
                onClick={
                  svc.id === "schemes"
                    ? (e) => {
                        e.preventDefault();
                        setTab("schemes");
                      }
                    : undefined
                }
                className="sm-card flex h-full flex-col justify-between gap-4 p-6 transition hover:-translate-y-0.5 hover:border-[#047857]"
              >
                <div className="space-y-3">
                  <ServiceIconBadge id={svc.id} size="md" />
                  <h2 className="font-display text-2xl text-[#0F172A]">{pickText(svc.title, lang)}</h2>
                  <p className="text-sm leading-relaxed text-[#334155]">{pickText(svc.summary, lang)}</p>
                </div>
                <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs font-bold">
                  <span className="text-[#047857]">
                    {svc.charter
                      ? `${pickText(svc.charter.time, lang)} · ${pickText(svc.charter.fee, lang)}`
                      : dict.site.readMore}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                </div>
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      {tab === "charter" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-2xl text-sm text-[#334155]">{dict.seva.charterSource}</p>
            <PrintButton dict={dict} />
          </div>
          <div className="sm-card overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead className="border-b-2 border-[#10B981] bg-[#ECFDF5] text-[#0F172A]">
                <tr>
                  <th className="px-4 py-3 font-bold">{dict.seva.tabServices}</th>
                  <th className="px-4 py-3 font-bold">{dict.seva.timeLabel}</th>
                  <th className="px-4 py-3 font-bold">{dict.seva.feeLabel}</th>
                  <th className="px-4 py-3 font-bold">{dict.seva.officer}</th>
                  <th className="px-4 py-3 font-bold">{dict.seva.firstAppeal}</th>
                  <th className="px-4 py-3 font-bold">{dict.seva.secondAppeal}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {charterRows.map((s) => (
                  <tr key={s.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-3 font-bold">
                      <a href={localePath(lang, `/seva/${s.id}`)} className="text-[#047857] hover:underline">
                        {pickText(s.title, lang)}
                      </a>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#0F172A]">{pickText(s.charter?.time, lang)}</td>
                    <td className="px-4 py-3 font-semibold text-[#0F172A]">{pickText(s.charter?.fee, lang)}</td>
                    <td className="px-4 py-3 text-[#334155]">{pickText(s.charter?.officer, lang)}</td>
                    <td className="px-4 py-3 text-[#334155]">{pickText(s.charter?.firstAppeal, lang)}</td>
                    <td className="px-4 py-3 text-[#334155]">{pickText(s.charter?.secondAppeal, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {tab === "schemes" ? (
        <div className="space-y-8">
          <p className="max-w-3xl text-sm text-[#334155]">{pickText(schemeIntro, lang)}</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSchemeFilter("all")}
              className={`min-h-[40px] rounded-full px-4 text-xs font-bold transition ${
                schemeFilter === "all"
                  ? "bg-[#047857] text-white shadow-sm"
                  : "border border-[#CBD5E1] bg-[#F1F5F9] text-[#0F172A] hover:bg-[#ECFDF5]"
              }`}
            >
              {dict.seva.filterAll}
            </button>
            {schemeGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSchemeFilter(g.id)}
                className={`min-h-[40px] rounded-full px-4 text-xs font-bold transition ${
                  schemeFilter === g.id
                    ? "bg-[#047857] text-white shadow-sm"
                    : "border border-[#CBD5E1] bg-[#F1F5F9] text-[#0F172A] hover:bg-[#ECFDF5]"
                }`}
              >
                {pickText(g.title, lang)}
              </button>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {visibleGroups.map((g) => (
              <section key={g.id} className="sm-card space-y-3 p-6">
                <h2 className="font-display text-2xl text-[#0F172A]">{pickText(g.title, lang)}</h2>
                <ul className="list-disc space-y-2 pl-5 text-sm text-[#334155]">
                  {g.items.map((it, idx) => (
                    <li key={idx}>{pickText(it, lang)}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-2xl text-[#0F172A]">{dict.seva.beneficiariesTitle}</h2>
            <PendingPanel lang={lang} dict={dict} />
          </section>

          <section className="space-y-5 rounded-[24px] border border-[#FDE68A] bg-gradient-to-br from-[#FFFBEB] via-white to-[#ECFDF5] p-6 shadow-sm sm:p-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl text-[#0F172A]">{dict.seva.abhiyanTitle}</h2>
              <p className="text-xs font-bold text-[#065F46]">{pickText(abhiyan.resolution, lang)}</p>
              <p className="text-xs text-[#334155]">{pickText(abhiyan.until, lang)}</p>
              <p className="rounded-xl border border-[#FDE68A] bg-[#FEF3C7] px-4 py-2.5 text-xs font-semibold text-[#92400E]">
                {dict.seva.abhiyanNotice}
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {abhiyan.pillars.map((p) => (
                <li key={p.id} className="space-y-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                  <div className="text-[11px] font-bold text-[#0369A1]">
                    {lang === "mr" ? `घटक ${formatDigits(p.serial, lang)}` : `Pillar ${p.serial}`}
                  </div>
                  <div className="text-sm font-semibold text-[#0F172A]">{pickText(p.title, lang)}</div>
                  <div className="flex items-end justify-between gap-2 pt-1">
                    <div className="tabular-nums text-2xl font-extrabold text-[#047857]">
                      {formatDigits(p.marks, lang)}
                    </div>
                    <span className="text-[10px] font-semibold text-[#334155]">/ {formatDigits(100, lang)}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#ECFDF5]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#0EA5E9]"
                      style={{ width: `${Math.min(100, Math.max(8, p.marks))}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <ExternalAction href={abhiyan.link} srHint={dict.site.external} className="text-sm font-bold text-[#047857] underline underline-offset-4">
              {lang === "mr" ? "महाराष्ट्र शासन पोर्टल" : "Government of Maharashtra"}
            </ExternalAction>
          </section>
        </div>
      ) : null}

      {tab === "revenue" ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl border border-[#FDBA74] bg-[#FFF7ED] p-5 text-sm font-semibold text-[#9A3412]">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{dict.seva.namunaWarn}</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {portalNotes.map((n, idx) => (
              <div key={idx} className="sm-card p-5 text-sm leading-relaxed text-[#334155]">
                {pickText(n, lang)}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ServiceChecklistClient({ items }: { items: string[] }) {
  const [done, setDone] = useState<Record<number, boolean>>({});
  return (
    <ul className="space-y-2.5">
      {items.map((text, idx) => {
        const checked = Boolean(done[idx]);
        return (
          <li key={idx}>
            <button
              type="button"
              onClick={() => setDone((p) => ({ ...p, [idx]: !p[idx] }))}
              aria-pressed={checked}
              className={`flex min-h-[48px] w-full items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition ${
                checked
                  ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-[#F1F5F9]"
              }`}
            >
              {checked ? (
                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
              ) : (
                <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#334155]" aria-hidden="true" />
              )}
              <span className={checked ? "line-through decoration-[#047857]" : ""}>{text}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
