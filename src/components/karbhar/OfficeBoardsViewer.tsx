"use client";

import Image from "next/image";
import { useState } from "react";
import { pickText, type Locale, type LocalizedText } from "@/i18n/config";
import { formatBoardDate, formatDigits } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";

interface BoardRow {
  n: number;
  name: LocalizedText;
  from: string;
  to: string;
  note?: LocalizedText;
}

export function OfficeBoardsViewer({
  lang,
  dict,
  image,
  note,
  sarpanchTerms,
  gramSevakTerms,
}: {
  lang: Locale;
  dict: Dictionary;
  image: string;
  note: LocalizedText;
  sarpanchTerms: BoardRow[];
  gramSevakTerms: BoardRow[];
}) {
  const [board, setBoard] = useState<"sarpanch" | "gramSevak">("sarpanch");
  const rows = board === "sarpanch" ? sarpanchTerms : gramSevakTerms;

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr] lg:items-start">
      <figure className="sm-card overflow-hidden">
        <Image
          src={image}
          alt={dict.karbhar.boardsTitle}
          width={774}
          height={1032}
          sizes="(max-width: 1024px) 100vw, 360px"
          className="h-auto w-full"
        />
        <figcaption className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-[#334155]">
          {pickText(note, lang)}
        </figcaption>
      </figure>

      <div className="sm-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <div className="inline-flex rounded-full border border-[#CBD5E1] bg-[#F1F5F9] p-1">
            <button
              type="button"
              onClick={() => setBoard("sarpanch")}
              aria-pressed={board === "sarpanch"}
              className={`min-h-[38px] rounded-full px-4 text-xs font-bold transition ${
                board === "sarpanch"
                  ? "bg-[#047857] text-white shadow-sm"
                  : "text-[#334155] hover:text-[#0F172A]"
              }`}
            >
              {dict.karbhar.tabSarpanch}
            </button>
            <button
              type="button"
              onClick={() => setBoard("gramSevak")}
              aria-pressed={board === "gramSevak"}
              className={`min-h-[38px] rounded-full px-4 text-xs font-bold transition ${
                board === "gramSevak"
                  ? "bg-[#047857] text-white shadow-sm"
                  : "text-[#334155] hover:text-[#0F172A]"
              }`}
            >
              {dict.karbhar.tabGramSevak}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b-2 border-[#0EA5E9] bg-[#EFF6FF] text-[#0F172A]">
              <tr>
                <th className="px-4 py-3 font-bold">{dict.karbhar.colNo}</th>
                <th className="px-4 py-3 font-bold">{dict.karbhar.colName}</th>
                <th className="px-4 py-3 font-bold">{dict.karbhar.colFrom}</th>
                <th className="px-4 py-3 font-bold">{dict.karbhar.colTo}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {rows.map((r) => (
                <tr key={r.n} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-2.5 tabular-nums font-bold text-[#047857]">
                    {formatDigits(r.n, lang)}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="font-semibold text-[#0F172A]">{pickText(r.name, lang)}</span>
                    {r.note ? (
                      <span className="block text-xs text-[#9A3412]">{pickText(r.note, lang)}</span>
                    ) : null}
                  </td>
                  <td className="px-4 py-2.5 tabular-nums whitespace-nowrap text-[#334155]">
                    {formatBoardDate(r.from, lang)}
                  </td>
                  <td className="px-4 py-2.5 tabular-nums whitespace-nowrap text-[#334155]">
                    {formatBoardDate(r.to, lang)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
