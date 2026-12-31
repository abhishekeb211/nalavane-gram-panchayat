import { Info } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/mr";

export function SourceChip({ text, dict }: { text: string; dict: Dictionary }) {
  return (
    <p className="flex items-start gap-1.5 text-xs leading-relaxed text-[#334155]">
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857]" aria-hidden="true" />
      <span>
        <strong className="font-semibold text-[#0F172A]">{dict.site.source}:</strong> {text}
      </span>
    </p>
  );
}
