"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { localePath, pickText, type Locale } from "@/i18n/config";
import { formatDigits } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import type { CommandItem } from "@/data/search-index";

const ALIASES: Record<string, string[]> = {
  janm: ["जन्म", "birth"],
  mrutyu: ["मृत्यू", "death"],
  vivah: ["विवाह", "marriage"],
  dakhla: ["दाखला", "certificate"],
  namuna: ["नमुना", "namuna"],
  pani: ["पाणी", "water", "मोरशेत", "पळसठिका"],
  morshet: ["मोरशेत", "morshet"],
  palasthika: ["पळसठिका", "palasthika"],
  surkulwadi: ["सुरकुलवाडी", "surkulwadi"],
  khandoba: ["खंडेराय", "खंडोबा", "khanderay"],
  gramsabha: ["ग्रामसभा", "gram sabha"],
  sarpanch: ["सरपंच", "sarpanch"],
  gharkul: ["घरकुल", "pmay"],
  talav: ["तलाव", "tank"],
  thibak: ["ठिबक", "drip"],
};

export const OPEN_COMMAND_EVENT = "sm-open-command";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_COMMAND_EVENT));
}

export function CommandPalette({
  lang,
  dict,
  items,
}: {
  lang: Locale;
  dict: Dictionary;
  items: CommandItem[];
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustom = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_EVENT, onCustom);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_EVENT, onCustom);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(t);
    }
  }, [open]);

  const suggestions =
    lang === "mr"
      ? ["जन्म दाखला", "नमुना ८", "मोरशेत", "खंडेराय", "ग्रामसभा", "घरकुल"]
      : ["Birth certificate", "Namuna 8", "Morshet", "Khanderaya", "Gram Sabha", "PMAY"];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 8);
    const expanded = new Set<string>([q]);
    for (const token of q.split(/\s+/)) {
      if (token) expanded.add(token);
      if (ALIASES[token]) {
        for (const a of ALIASES[token]) expanded.add(a.toLowerCase());
      }
    }
    const terms = Array.from(expanded);
    return items.filter((item) => {
      const hay = `${item.title.mr} ${item.title.en ?? ""} ${item.subtitle.mr} ${item.subtitle.en ?? ""} ${item.group.mr} ${item.group.en ?? ""} ${item.keywords}`.toLowerCase();
      return terms.some((t) => hay.includes(t));
    });
  }, [query, items]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={dict.command.title}
      data-testid="command-palette"
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-[#0F172A]/35 p-4 pt-[10vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-[24px] border border-[#CBD5E1] bg-white shadow-2xl shadow-slate-900/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3.5 sm:px-5">
          <Search className="h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.command.placeholder}
            data-testid="command-input"
            className="w-full bg-transparent text-base text-[#0F172A] placeholder:text-[#334155]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={dict.site.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1F5F9] text-[#0F172A] transition hover:bg-[#E2E8F0]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
          {!query.trim() ? (
            <div className="mb-4">
              <div className="mb-2 text-xs font-bold uppercase tracking-wide text-[#334155]">
                {dict.command.suggestions}
              </div>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="rounded-full bg-[#F1F5F9] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:bg-[#047857] hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mb-3 text-xs font-bold text-[#047857]">
              {formatDigits(results.length, lang)} {dict.command.resultsSuffix}
            </div>
          )}

          {results.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#334155]">{dict.command.noResults}</p>
          ) : (
            <ul className="space-y-1.5">
              {results.slice(0, 12).map((item) => (
                <li key={item.id}>
                  <a
                    href={localePath(lang, item.href)}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between gap-3 rounded-2xl px-3.5 py-3 transition hover:bg-[#F0FDF4]"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-[#C2410C]">
                        {pickText(item.group, lang)}
                      </span>
                      <div className="font-bold text-[#0F172A]">{pickText(item.title, lang)}</div>
                      <div className="truncate text-xs text-[#334155]">
                        {pickText(item.subtitle, lang)}
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#334155] transition group-hover:translate-x-0.5 group-hover:text-[#047857]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
