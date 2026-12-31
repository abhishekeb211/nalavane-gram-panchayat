"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { pickText, type Locale, type LocalizedText } from "@/i18n/config";
import { formatDigits } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { ExternalAction } from "../ui/ExternalAction";

export interface NeighbourItem {
  id: string;
  name: LocalizedText;
  directionsUrl: string;
  straightLineKm: number | null;
  bearingDeg: number | null;
  direction: LocalizedText | null;
}

const CX = 150;
const CY = 150;
const MAX_R = 110;
const MAX_KM = 8;

function polar(km: number, deg: number) {
  const r = (km / MAX_KM) * MAX_R;
  const rad = (deg * Math.PI) / 180;
  return { x: CX + r * Math.sin(rad), y: CY - r * Math.cos(rad) };
}

export function CompassExplorer({
  lang,
  dict,
  places,
}: {
  lang: Locale;
  dict: Dictionary;
  places: NeighbourItem[];
}) {
  const plotted = places.filter((p) => p.straightLineKm !== null && p.bearingDeg !== null);
  const [selectedId, setSelectedId] = useState(plotted[0]?.id ?? "");
  const active = plotted.find((p) => p.id === selectedId) ?? plotted[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
      <div className="sm-card p-4">
        <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-[280px]" role="img" aria-label={dict.gaav.neighboursTitle}>
          <defs>
            <radialGradient id="compass-sky" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ECFDF5" />
              <stop offset="55%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#F0F9FF" />
            </radialGradient>
          </defs>
          <circle cx={CX} cy={CY} r={MAX_R} fill="url(#compass-sky)" stroke="#0EA5E9" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx={CX} cy={CY} r={(5 / MAX_KM) * MAX_R} fill="none" stroke="#0284C7" strokeOpacity="0.3" strokeDasharray="4 4" />
          <circle cx={CX} cy={CY} r={(2.5 / MAX_KM) * MAX_R} fill="none" stroke="#10B981" strokeOpacity="0.35" strokeDasharray="4 4" />
          {/* Subtle crosshairs */}
          <line x1={CX} y1={CY - MAX_R} x2={CX} y2={CY + MAX_R} stroke="#0284C7" strokeOpacity="0.16" />
          <line x1={CX - MAX_R} y1={CY} x2={CX + MAX_R} y2={CY} stroke="#0284C7" strokeOpacity="0.16" />
          <text x={CX} y={24} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{lang === "mr" ? "उत्तर" : "N"}</text>
          <text x={CX} y={288} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{lang === "mr" ? "दक्षिण" : "S"}</text>
          <text x={280} y={CY + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{lang === "mr" ? "पूर्व" : "E"}</text>
          <text x={20} y={CY + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{lang === "mr" ? "पश्चिम" : "W"}</text>
          {active && active.straightLineKm !== null && active.bearingDeg !== null ? (
            <line
              x1={CX}
              y1={CY}
              x2={polar(active.straightLineKm, active.bearingDeg).x}
              y2={polar(active.straightLineKm, active.bearingDeg).y}
              stroke="#EA580C"
              strokeWidth="2.5"
              strokeDasharray="4 3"
            />
          ) : null}
          {plotted.map((p) => {
            const pt = polar(p.straightLineKm as number, p.bearingDeg as number);
            const on = active?.id === p.id;
            return (
              <g key={p.id} onClick={() => setSelectedId(p.id)} className="cursor-pointer">
                {on ? <circle cx={pt.x} cy={pt.y} r={13} fill="#FB923C" fillOpacity="0.3" /> : null}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={on ? 8 : 5.5}
                  fill={on ? "#C2410C" : "#0369A1"}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              </g>
            );
          })}
          {/* Center Nalavane emerald beacon */}
          <circle cx={CX} cy={CY} r={13} fill="#10B981" fillOpacity="0.25" />
          <circle cx={CX} cy={CY} r={8} fill="#047857" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
        {active ? (
          <div className="mt-3 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-3 text-xs">
            <div className="text-sm font-bold text-[#0F172A]">{pickText(active.name, lang)}</div>
            <div className="text-[#334155]">
              {formatDigits(active.straightLineKm?.toFixed(2) ?? "", lang)} {lang === "mr" ? "कि.मी." : "km"} · {pickText(active.direction, lang)}
            </div>
            <ExternalAction href={active.directionsUrl} srHint={dict.site.external} className="mt-1.5 font-bold text-[#047857] underline">
              {dict.sampark.directions}
            </ExternalAction>
          </div>
        ) : null}
      </div>

      <ul className="grid gap-2.5 sm:grid-cols-2">
        {plotted.map((p) => {
          const on = active?.id === p.id;
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setSelectedId(p.id)}
                aria-pressed={on}
                className={`flex min-h-[52px] w-full items-center justify-between gap-2 rounded-2xl border px-4 py-2 text-left text-sm transition ${
                  on
                    ? "border-[#047857] bg-[#ECFDF5] text-[#065F46] shadow-sm"
                    : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0EA5E9] hover:bg-[#F0F9FF]"
                }`}
              >
                <span className="inline-flex items-center gap-2 font-bold">
                  <MapPin className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
                  <span>{pickText(p.name, lang)}</span>
                </span>
                <span className="tabular-nums text-xs font-semibold text-[#334155]">
                  {formatDigits(p.straightLineKm?.toFixed(2) ?? "", lang)} {lang === "mr" ? "कि.मी." : "km"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export interface GalleryPhoto {
  id: string;
  category: "village-reference" | "press" | "video";
  src: string;
  title: LocalizedText;
  alt: LocalizedText;
  caption: LocalizedText;
  credit: string;
}

export function MasonryGallery({
  lang,
  dict,
  items,
}: {
  lang: Locale;
  dict: Dictionary;
  items: GalleryPhoto[];
}) {
  const [cat, setCat] = useState<"all" | GalleryPhoto["category"]>("all");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const visible = cat === "all" ? items : items.filter((i) => i.category === cat);
  const active = activeIdx !== null ? visible[activeIdx] : null;

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") setActiveIdx((i) => (i === null ? null : (i + 1) % visible.length));
      if (e.key === "ArrowLeft") setActiveIdx((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, visible.length]);

  const filters: { id: typeof cat; label: string }[] = [
    { id: "all", label: dict.gaav.galleryAll },
    { id: "village-reference", label: dict.gaav.galleryRef },
    { id: "press", label: dict.gaav.galleryPress },
    { id: "video", label: dict.gaav.galleryVideo },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              setCat(f.id);
              setActiveIdx(null);
            }}
            className={`min-h-[40px] rounded-full px-4 text-xs font-bold transition ${
              cat === f.id
                ? "bg-[#047857] text-white shadow-sm"
                : "border border-[#CBD5E1] bg-[#F1F5F9] text-[#0F172A] hover:bg-[#ECFDF5]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, idx) => (
          <li key={item.id} className="sm-card flex flex-col overflow-hidden transition hover:border-[#047857]">
            <button
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F1F5F9]"
              aria-label={pickText(item.title, lang)}
            >
              <Image
                src={item.src}
                alt={pickText(item.alt, lang)}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
            <div className="flex flex-1 flex-col justify-between gap-2 p-4">
              <div className="text-sm font-bold text-[#0F172A]">{pickText(item.title, lang)}</div>
              <div className="text-[11px] font-semibold text-[#C2410C]">{item.credit}</div>
            </div>
          </li>
        ))}
      </ul>

      {active && activeIdx !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[24px] border border-[#CBD5E1] bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#0F172A]">{pickText(active.title, lang)}</h3>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label={dict.site.close}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F1F5F9]">
              <Image src={active.src} alt={pickText(active.alt, lang)} fill sizes="860px" className="object-contain" />
            </div>
            <p className="mt-3 text-sm text-[#334155]">{pickText(active.caption, lang)}</p>
            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx - 1 + visible.length) % visible.length)}
                className="inline-flex min-h-[42px] items-center gap-1 rounded-full bg-[#F1F5F9] px-4 text-xs font-bold text-[#0F172A] hover:bg-[#ECFDF5]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                {dict.gaav.prev}
              </button>
              <span className="text-xs font-semibold text-[#334155]">{active.credit}</span>
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx + 1) % visible.length)}
                className="inline-flex min-h-[42px] items-center gap-1 rounded-full bg-[#F1F5F9] px-4 text-xs font-bold text-[#0F172A] hover:bg-[#ECFDF5]"
              >
                {dict.gaav.next}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
