import { ArrowUpRight, Clock } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/mr";

export function PendingPanel({
  lang,
  dict,
  title,
  body,
  showContact = true,
}: {
  lang: Locale;
  dict: Dictionary;
  title?: string;
  body?: string;
  showContact?: boolean;
}) {
  return (
    <div className="rounded-[20px] border border-dashed border-[#FDBA74] bg-gradient-to-br from-[#FFFBEB] to-[#FFF7ED] p-5 sm:p-6">
      <div className="flex items-start gap-3.5">
        <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C2410C] text-white shadow-sm">
          <Clock className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="space-y-1.5">
          <h3 className="text-base font-bold text-[#0F172A]">{title ?? dict.pending.title}</h3>
          <p className="max-w-2xl text-sm leading-relaxed text-[#334155]">
            {body ?? dict.pending.body}
          </p>
          {showContact ? (
            <div className="pt-2">
              <a
                href={localePath(lang, "/sampark")}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#047857] px-4 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#065F46]"
              >
                <span>{dict.pending.contact}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
