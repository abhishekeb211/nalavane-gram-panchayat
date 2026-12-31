"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Contrast } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import type { Locale } from "@/i18n/config";

type FontSize = "sm" | "md" | "lg";
const EVT = "sm-a11y-event";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVT, cb);
  };
}

function getSize(): FontSize {
  try {
    const v = localStorage.getItem("sm-font-size");
    if (v === "sm" || v === "md" || v === "lg") return v;
  } catch {}
  return "md";
}

function getContrast(): boolean {
  try {
    return localStorage.getItem("sm-contrast") === "high";
  } catch {
    return false;
  }
}

export function A11yPopover({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const fontSize = useSyncExternalStore<FontSize>(subscribe, getSize, () => "md");
  const highContrast = useSyncExternalStore<boolean>(subscribe, getContrast, () => false);

  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
  }, [fontSize]);

  useEffect(() => {
    if (highContrast) document.documentElement.dataset.contrast = "high";
    else delete document.documentElement.dataset.contrast;
  }, [highContrast]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const setSize = (next: FontSize) => {
    try {
      localStorage.setItem("sm-font-size", next);
      window.dispatchEvent(new Event(EVT));
    } catch {}
  };

  const toggleContrast = () => {
    const next = !highContrast;
    try {
      localStorage.setItem("sm-contrast", next ? "high" : "normal");
      window.dispatchEvent(new Event(EVT));
    } catch {}
  };

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={dict.a11y.popoverLabel}
        data-testid="a11y-popover-btn"
        className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-2.5 text-xs font-bold whitespace-nowrap text-[#0F172A] shadow-sm transition hover:border-[#047857] hover:bg-[#ECFDF5] hover:text-[#065F46] sm:min-h-[42px] sm:px-3 sm:text-sm"
      >
        {dict.a11y.popoverBtn}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label={dict.a11y.popoverLabel}
          className="absolute right-0 top-[calc(100%+10px)] z-50 w-64 rounded-2xl border border-[#CBD5E1] bg-white p-4 shadow-xl shadow-slate-900/10"
        >
          <div className="mb-2 text-xs font-bold uppercase tracking-wide text-[#334155]">
            {dict.a11y.textSize}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(["sm", "md", "lg"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                aria-pressed={fontSize === s}
                data-testid={`font-size-${s}`}
                className={`min-h-[40px] rounded-xl text-sm font-bold transition ${
                  fontSize === s
                    ? "bg-[#047857] text-white shadow-sm"
                    : "bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]"
                }`}
              >
                {s === "sm" ? (lang === "mr" ? "अ−" : "A−") : s === "md" ? (lang === "mr" ? "अ" : "A") : lang === "mr" ? "अ+" : "A+"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleContrast}
            aria-pressed={highContrast}
            data-testid="high-contrast-toggle"
            className={`mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border text-sm font-bold transition ${
              highContrast
                ? "border-[#0F172A] bg-[#0F172A] text-white"
                : "border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] hover:border-[#047857] hover:bg-[#ECFDF5]"
            }`}
          >
            <Contrast className="h-4 w-4" aria-hidden="true" />
            <span>{highContrast ? dict.a11y.contrastOn : dict.a11y.contrast}</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
