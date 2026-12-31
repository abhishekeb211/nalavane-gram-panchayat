"use client";

import { Printer } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/mr";

export function PrintButton({ dict }: { dict: Dictionary }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] shadow-sm transition hover:border-[#047857] hover:bg-[#ECFDF5] hover:text-[#065F46]"
    >
      <Printer className="h-4 w-4 text-[#047857]" aria-hidden="true" />
      <span>{dict.site.print}</span>
    </button>
  );
}
