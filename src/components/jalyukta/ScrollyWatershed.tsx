"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { pickText, type Locale, type LocalizedText } from "@/i18n/config";
import { formatDigits } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";

export function ScrollyWatershed({
  lang,
  dict,
  steps,
}: {
  lang: Locale;
  dict: Dictionary;
  steps: { id: string; title: LocalizedText; body: LocalizedText }[];
}) {
  const [stage, setStage] = useState(3);
  const current = steps[stage] ?? steps[0];

  const showRain = stage >= 1;
  const showFlow = stage >= 2;
  const showTank = stage >= 3;
  const showRecharge = stage >= 4;
  const showCrops = stage >= 5;

  return (
    <div className="overflow-hidden rounded-[26px] border border-[#BAE6FD] bg-gradient-to-br from-white via-[#F0F9FF] to-[#ECFDF5] p-6 shadow-md shadow-sky-900/5 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.jalyukta.scrollyTitle}</h2>
        <span className="rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1 text-xs font-bold text-[#0369A1] shadow-sm">
          {formatDigits(stage + 1, lang)} / {formatDigits(steps.length, lang)}
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 600 330"
            className="w-full rounded-2xl border-2 border-white bg-[#E0F2FE] shadow-lg shadow-sky-900/10"
            role="img"
            aria-label={pickText(current.title, lang)}
          >
            <defs>
              <linearGradient id="ws-sky-dry" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="100%" stopColor="#FFEDD5" />
              </linearGradient>
              <linearGradient id="ws-sky-wet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="65%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="ws-hill-back" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={showCrops ? "#6EE7B7" : "#FDE68A"} />
                <stop offset="100%" stopColor={showCrops ? "#34D399" : "#FCD34D"} />
              </linearGradient>
              <linearGradient id="ws-hill-front" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={showCrops ? "#10B981" : "#F59E0B"} />
                <stop offset="100%" stopColor={showCrops ? "#059669" : "#D97706"} />
              </linearGradient>
              <linearGradient id="ws-water" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
              <linearGradient id="ws-earth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
              <linearGradient id="ws-aquifer" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.45" />
              </linearGradient>
            </defs>

            {/* Daylight sky */}
            <rect width="600" height="225" fill={showRain ? "url(#ws-sky-wet)" : "url(#ws-sky-dry)"} />

            {/* Golden Sun on dry stage */}
            {!showRain ? (
              <g>
                <circle cx="495" cy="58" r="34" fill="#FDE047" opacity="0.45" />
                <circle cx="495" cy="58" r="22" fill="#FBBF24" />
              </g>
            ) : (
              <circle cx="515" cy="50" r="18" fill="#FDE047" opacity="0.65" />
            )}

            {/* Distant soft Sahyadri ridge */}
            <path
              d="M0 165 Q95 102 210 142 T430 128 T600 150 L600 245 L0 245 Z"
              fill="url(#ws-hill-back)"
              opacity="0.85"
            />

            {/* Soft daylight monsoon clouds & crisp blue rain */}
            {showRain ? (
              <g>
                <g fill="#FFFFFF" opacity="0.92">
                  <ellipse cx="145" cy="48" rx="54" ry="20" />
                  <ellipse cx="120" cy="55" rx="34" ry="15" />
                  <ellipse cx="176" cy="56" rx="36" ry="14" />
                </g>
                <g fill="#E0F2FE" opacity="0.95">
                  <ellipse cx="305" cy="40" rx="68" ry="22" />
                  <ellipse cx="268" cy="50" rx="40" ry="16" />
                  <ellipse cx="348" cy="49" rx="42" ry="15" />
                </g>
                <g fill="#FFFFFF" opacity="0.88">
                  <ellipse cx="445" cy="56" rx="46" ry="16" />
                  <ellipse cx="422" cy="63" rx="30" ry="12" />
                </g>
                {[115, 150, 185, 255, 288, 322, 355, 425, 458].map((x, idx) => (
                  <line
                    key={x}
                    x1={x}
                    y1={idx % 2 === 0 ? 74 : 84}
                    x2={x - 10}
                    y2={idx % 2 === 0 ? 116 : 126}
                    stroke="#0284C7"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    opacity="0.78"
                  />
                ))}
              </g>
            ) : null}

            {/* Foreground Sahyadri Plateau & slope */}
            <path
              d="M0 162 L110 135 L188 172 L258 210 L368 210 L432 184 L600 184 L600 246 L0 246 Z"
              fill="url(#ws-hill-front)"
            />

            {/* Contour trench lines on slope */}
            <path d="M55 150 L96 146" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M126 154 L164 166" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round" />

            {/* Runoff Flow streams */}
            {showFlow ? (
              <g stroke="#0284C7" strokeWidth="3.2" strokeLinecap="round" fill="none">
                <path d="M92 146 Q142 164 202 184" strokeDasharray="7 5" />
                <path d="M128 152 Q188 178 248 200" strokeDasharray="7 5" />
              </g>
            ) : null}

            {/* Percolation Tank water body */}
            <path
              d="M218 196 L258 210 L368 210 L404 196 Z"
              fill={showTank ? "url(#ws-water)" : "#D97706"}
              fillOpacity={showTank ? "1" : "0.35"}
            />
            {showTank ? (
              <g>
                <ellipse cx="311" cy="197" rx="90" ry="7.5" fill="#7DD3FC" opacity="0.9" />
                <path d="M256 198 Q284 193 312 198 T366 198" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
              </g>
            ) : null}

            {/* Bright Subsoil / Groundwater Recharge cross-section */}
            <rect x="0" y="242" width="600" height="88" fill="url(#ws-earth)" />
            <line x1="0" y1="242" x2="600" y2="242" stroke="#D97706" strokeOpacity="0.25" strokeWidth="2" />

            {showRecharge ? (
              <g>
                <rect x="172" y="250" width="288" height="36" rx="18" fill="url(#ws-aquifer)" stroke="#0284C7" strokeOpacity="0.45" strokeWidth="1.5" />
                {[260, 295, 330, 365].map((x) => (
                  <g key={x}>
                    <line x1={x} y1="212" x2={x} y2="255" stroke="#0284C7" strokeWidth="2.4" strokeDasharray="4 4" />
                    <path d={`M${x - 4} 251 L${x} 257 L${x + 4} 251`} stroke="#0284C7" strokeWidth="2" fill="none" strokeLinecap="round" />
                  </g>
                ))}
              </g>
            ) : null}

            {/* Farming / Drip Irrigation Benefit */}
            {showCrops ? (
              <g>
                {[452, 486, 520, 554].map((x) => (
                  <g key={x}>
                    <line x1={x} y1="186" x2={x} y2="152" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
                    <circle cx={x} cy="148" r="10" fill="#10B981" />
                    <circle cx={x - 3} cy="145" r="3.5" fill="#6EE7B7" />
                    <circle cx={x + 4} cy="151" r="2.2" fill="#FDE047" />
                  </g>
                ))}
              </g>
            ) : null}

            {/* Crisp white stage caption pill */}
            <rect x="16" y="294" width="568" height="26" rx="13" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1" />
            <text x="30" y="311" fill="#0F172A" fontSize="12.5" fontWeight="700">
              {formatDigits(stage + 1, lang)} / {formatDigits(steps.length, lang)} · {pickText(current.title, lang)}
            </text>
          </svg>
        </div>

        <div className="space-y-4 lg:col-span-5">
          {/* Connected horizontal step progress bar */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-2" role="tablist">
              {steps.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === stage}
                  onClick={() => setStage(idx)}
                  className={`min-h-[40px] min-w-[40px] rounded-full px-3.5 text-xs font-bold transition ${
                    idx === stage
                      ? "bg-[#0369A1] text-white shadow-md shadow-sky-700/20"
                      : idx < stage
                        ? "border border-[#BAE6FD] bg-[#E0F2FE] text-[#075985]"
                        : "border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0369A1]"
                  }`}
                >
                  {formatDigits(idx + 1, lang)}
                </button>
              ))}
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E0F2FE]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0369A1] via-[#0EA5E9] to-[#10B981] transition-all duration-300"
                style={{ width: `${Math.round(((stage + 1) / steps.length) * 100)}%` }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-[#BAE6FD] bg-white p-5 shadow-sm"
            >
              <h3 className="text-xl font-bold text-[#0F172A]">{pickText(current.title, lang)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                {pickText(current.body, lang)}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
