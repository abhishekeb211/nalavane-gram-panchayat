import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buildAlternates, isLocale, localePath, pickText, type Locale } from "@/i18n/config";
import { formatDate } from "@/i18n/format";
import { getDictionary, getNotices } from "@/data/loaders";
import { PrintButton } from "@/components/ui/PrintButton";
import { SourceChip } from "@/components/ui/SourceChip";

export function generateStaticParams() {
  const n = getNotices();
  const ids = [...n.officialNotices.map((x) => x.id), ...n.regionalPress.map((x) => x.id)];
  return (["mr", "en"] as const).flatMap((locale) => ids.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const data = getNotices();
  const item =
    data.officialNotices.find((x) => x.id === slug) ??
    data.regionalPress.find((x) => x.id === slug);
  if (!item) return {};
  return { title: pickText(item.title, lang), description: pickText(item.summary, lang), alternates: buildAlternates(lang, `/karbhar/notices/${slug}`) };
}

export default async function NoticeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const data = getNotices();
  const press = data.regionalPress.find((x) => x.id === slug);
  const item = data.officialNotices.find((x) => x.id === slug) ?? press;
  if (!item) notFound();

  return (
    <div className="sm-container max-w-4xl space-y-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a href={localePath(lang, "/karbhar#notices")} className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#047857] hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{dict.site.back}</span>
        </a>
        <PrintButton dict={dict} />
      </div>
      <div className="text-xs font-semibold text-[#334155]">{formatDate(item.publishedOn || null, lang)}</div>
      <h1 className="font-display text-4xl text-[#0F172A]">{pickText(item.title, lang)}</h1>
      {press ? (
        <p className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] px-4 py-2.5 text-xs font-semibold text-[#9A3412]">
          {dict.karbhar.regionalWarn}
        </p>
      ) : null}
      <article className="sm-card space-y-4 p-6">
        <p className="whitespace-pre-line text-base leading-relaxed text-[#334155]">{pickText(item.body, lang)}</p>
        {press ? <SourceChip text={pickText(press.sourceNote, lang)} dict={dict} /> : null}
      </article>
    </div>
  );
}
