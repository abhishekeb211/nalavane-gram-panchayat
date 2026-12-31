"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckSquare, Clock, IndianRupee, Square, X } from "lucide-react";
import { localePath, pickText, type Locale, type LocalizedText } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { DocumentIcon, ServiceIconBadge } from "../ui/DaylightGraphics";
import { SpeakButton } from "../ui/SpeakButton";

export interface DeskService {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  documents: LocalizedText[];
  charter?: {
    time: LocalizedText;
    fee: LocalizedText;
    where: LocalizedText;
  };
}

export function BentoCitizenDesk({
  lang,
  dict,
  services,
}: {
  lang: Locale;
  dict: Dictionary;
  services: DeskService[];
}) {
  const quickServices = services.filter((s) => s.charter).slice(0, 6);
  const [selectedId, setSelectedId] = useState(quickServices[0]?.id ?? "");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});

  const selected = quickServices.find((s) => s.id === selectedId) ?? quickServices[0];

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const selectService = (id: string) => {
    setSelectedId(id);
    setCheckedDocs({});
  };

  return (
    <div className="sm-card flex flex-col justify-between gap-5 p-6 lg:col-span-5">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl text-[#0F172A]">{dict.home.deskTitle}</h2>
            <p className="mt-1 text-sm text-[#334155]">{dict.home.deskSubtitle}</p>
          </div>
          <a
            href={localePath(lang, "/seva")}
            className="shrink-0 text-xs font-bold text-[#047857] underline-offset-4 hover:underline"
          >
            {dict.site.viewAll}
          </a>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={dict.home.deskTitle}>
          {quickServices.map((svc) => {
            const active = selected?.id === svc.id;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => selectService(svc.id)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-[#047857] text-white shadow-sm"
                    : "border border-[#E2E8F0] bg-[#F1F5F9] text-[#0F172A] hover:border-[#A7F3D0] hover:bg-[#ECFDF5] hover:text-[#065F46]"
                }`}
              >
                {pickText(svc.title, lang)}
              </button>
            );
          })}
        </div>
      </div>

      {selected ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <ServiceIconBadge id={selected.id} size="sm" />
                <h3 className="text-base font-bold text-[#0F172A]">
                  {pickText(selected.title, lang)}
                </h3>
              </div>
              {selected.charter ? (
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2.5 py-1 text-[#075985]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {pickText(selected.charter.time, lang)}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[#065F46]">
                    <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                    {pickText(selected.charter.fee, lang)}
                  </span>
                </div>
              ) : null}
            </div>
            <p className="mt-2.5 text-sm text-[#334155]">{pickText(selected.summary, lang)}</p>

            {/* Inline required documents preview with distinct visual icons */}
            {selected.documents.length > 0 ? (
              <ul className="mt-3 space-y-1.5" aria-label={dict.seva.documents}>
                {selected.documents.slice(0, 3).map((doc, idx) => {
                  const docText = pickText(doc, lang);
                  return (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#0F172A]"
                    >
                      <DocumentIcon text={docText} />
                      <span>{docText}</span>
                    </li>
                  );
                })}
              </ul>
            ) : null}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <SpeakButton
                lang={lang}
                text={`${pickText(selected.title, lang)}. ${selected.documents.slice(0, 4).map((d) => pickText(d, lang)).join(". ")}`}
                listenLabel={dict.speak.listen}
                stopLabel={dict.speak.stop}
              />
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#047857] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#065F46]"
              >
                <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.home.deskChecklistBtn}</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      ) : null}

      {/* Slide-over interactive quick checklist drawer */}
      {drawerOpen && selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pickText(selected.title, lang)}
          className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/35 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#E2E8F0] bg-white p-6 shadow-2xl"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <ServiceIconBadge id={selected.id} size="md" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wide text-[#047857]">
                      {dict.seva.drawerTitle}
                    </span>
                    <h3 className="mt-0.5 font-display text-2xl text-[#0F172A]">
                      {pickText(selected.title, lang)}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={dict.site.close}
                  data-testid="drawer-close"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1F5F9] text-[#0F172A] transition hover:bg-[#E2E8F0]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {selected.charter ? (
                <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-4 text-sm">
                  <div>
                    <div className="text-xs font-medium text-[#334155]">{dict.seva.timeLabel}</div>
                    <div className="font-bold text-[#075985]">
                      {pickText(selected.charter.time, lang)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#334155]">{dict.seva.feeLabel}</div>
                    <div className="font-bold text-[#065F46]">
                      {pickText(selected.charter.fee, lang)}
                    </div>
                  </div>
                </div>
              ) : null}

              <div>
                <h4 className="mb-2 text-sm font-bold text-[#0F172A]">{dict.seva.documents}</h4>
                <ul className="space-y-2">
                  {selected.documents.map((doc, idx) => {
                    const done = Boolean(checkedDocs[idx]);
                    return (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => setCheckedDocs((p) => ({ ...p, [idx]: !p[idx] }))}
                          aria-pressed={done}
                          className={`flex min-h-[46px] w-full items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition ${
                            done
                              ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
                              : "border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-[#F1F5F9]"
                          }`}
                        >
                          {done ? (
                            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                          ) : (
                            <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#334155]" aria-hidden="true" />
                          )}
                          <span className={done ? "line-through decoration-[#047857]" : ""}>
                            {pickText(doc, lang)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <a
              href={localePath(lang, `/seva/${selected.id}`)}
              className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#047857] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#065F46]"
            >
              <span>{dict.seva.openFullPage}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      ) : null}
    </div>
  );
}
