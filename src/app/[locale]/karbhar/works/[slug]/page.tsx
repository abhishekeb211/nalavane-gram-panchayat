import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buildAlternates, isLocale, localePath, pickText, type Locale } from "@/i18n/config";
import { formatDate } from "@/i18n/format";
import { getDictionary, getWorks } from "@/data/loaders";
import { StatusPill } from "@/components/ui/StatusPill";
import { SourceChip } from "@/components/ui/SourceChip";

export function generateStaticParams() {
  return (["mr", "en"] as const).flatMap((locale) =>
    getWorks().items.map((w) => ({ locale, slug: w.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const w = getWorks().items.find((x) => x.id === slug);
  if (!w) return {};
  return { title: pickText(w.title, lang), description: pickText(w.summary, lang), alternates: buildAlternates(lang, `/karbhar/works/${slug}`) };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const w = getWorks().items.find((x) => x.id === slug);
  if (!w) notFound();

  return (
    <div className="sm-container max-w-4xl space-y-6 py-10">
      <a href={localePath(lang, "/karbhar#works")} className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#047857] hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{dict.site.back}</span>
      </a>
      <StatusPill kind={w.workStatus} dict={dict} label={pickText(w.displayStatus, lang)} />
      <h1 className="font-display text-4xl text-[#0F172A]">{pickText(w.title, lang)}</h1>
      <div className="sm-card space-y-4 p-6">
        <p className="whitespace-pre-line text-base leading-relaxed text-[#334155]">{pickText(w.body, lang)}</p>
        <dl className="grid gap-3 border-t border-[#E2E8F0] pt-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-[#334155]">{dict.karbhar.costLabel}</dt>
            <dd className="font-bold text-[#9A3412]">{w.approvedCost || dict.karbhar.costPending}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#334155]">{dict.site.lastUpdated}</dt>
            <dd className="font-bold text-[#0F172A]">{formatDate(w.updatedAt, lang)}</dd>
          </div>
        </dl>
        <SourceChip text={pickText(w.sourceLabel, lang)} dict={dict} />
      </div>
    </div>
  );
}
