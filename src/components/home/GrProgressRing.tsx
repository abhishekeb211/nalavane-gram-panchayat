import { ArrowRight, ShieldCheck } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { formatDigits } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";

export function GrProgressRing({
  lang,
  dict,
  published,
  partial,
  pending,
  total,
}: {
  lang: Locale;
  dict: Dictionary;
  published: number;
  partial: number;
  pending: number;
  total: number;
}) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const pubLen = (published / total) * circumference;
  const partLen = (partial / total) * circumference;
  const pendLen = (pending / total) * circumference;

  return (
    <div className="sm-mint-card flex flex-col justify-between gap-5 p-6 lg:col-span-4">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#065F46] shadow-sm">
          <ShieldCheck className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
          <span>{dict.home.grTitle}</span>
        </span>
        <p className="mt-2.5 text-xs leading-relaxed text-[#334155]">{dict.home.grSubtitle}</p>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative h-32 w-32 shrink-0">
          <svg viewBox="0 0 116 116" className="h-full w-full -rotate-90" aria-hidden="true">
            <defs>
              <linearGradient id="gr-ring-pub" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
              <linearGradient id="gr-ring-part" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="gr-ring-pend" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FB923C" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>
            {/* Outer subtle calibration tick ring */}
            <circle
              cx="58"
              cy="58"
              r="53"
              fill="none"
              stroke="#A7F3D0"
              strokeWidth="1.5"
              strokeDasharray="2 7"
            />
            <circle cx="58" cy="58" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="10" />
            <circle
              cx="58"
              cy="58"
              r={radius}
              fill="none"
              stroke="url(#gr-ring-pub)"
              strokeWidth="10"
              strokeDasharray={`${Math.max(pubLen - 2, 0)} ${circumference}`}
              strokeLinecap="round"
            />
            {partial > 0 ? (
              <circle
                cx="58"
                cy="58"
                r={radius}
                fill="none"
                stroke="url(#gr-ring-part)"
                strokeWidth="10"
                strokeDasharray={`${Math.max(partLen - 2, 0)} ${circumference}`}
                strokeDashoffset={-pubLen}
                strokeLinecap="round"
              />
            ) : null}
            {pending > 0 ? (
              <circle
                cx="58"
                cy="58"
                r={radius}
                fill="none"
                stroke="url(#gr-ring-pend)"
                strokeWidth="10"
                strokeDasharray={`${Math.max(pendLen - 2, 0)} ${circumference}`}
                strokeDashoffset={-(pubLen + partLen)}
                strokeLinecap="round"
                opacity="0.35"
              />
            ) : null}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="tabular-nums font-sans text-2xl font-extrabold text-[#0F172A]">
              {formatDigits(`${published}/${total}`, lang)}
            </span>
          </div>
        </div>

        <ul className="space-y-2 text-xs font-bold">
          <li className="flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-white px-3 py-1.5 text-[#065F46] shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            <span>
              {formatDigits(published, lang)} {dict.home.grCompleted}
            </span>
          </li>
          <li className="flex items-center gap-2 rounded-full border border-[#FDE68A] bg-white px-3 py-1.5 text-[#92400E] shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            <span>
              {formatDigits(partial, lang)} {dict.home.grPartial}
            </span>
          </li>
          <li className="flex items-center gap-2 rounded-full border border-[#FDBA74] bg-white px-3 py-1.5 text-[#9A3412] shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EA580C]" />
            <span>
              {formatDigits(pending, lang)} {dict.home.grPending}
            </span>
          </li>
        </ul>
      </div>

      <a
        href={localePath(lang, "/karbhar")}
        className="inline-flex min-h-[44px] items-center justify-between rounded-full bg-[#047857] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#065F46]"
      >
        <span>{dict.home.grCta}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
