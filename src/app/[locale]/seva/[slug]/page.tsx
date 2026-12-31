import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, IndianRupee, MapPin, ShieldAlert } from "lucide-react";
import { buildAlternates, isLocale, localePath, pickText, type Locale } from "@/i18n/config";
import { getDictionary, getServices, getVillage } from "@/data/loaders";
import { ServiceChecklistClient } from "@/components/seva/SevaHubClient";
import { PrintButton } from "@/components/ui/PrintButton";
import { ExternalAction } from "@/components/ui/ExternalAction";
import { SourceChip } from "@/components/ui/SourceChip";
import { ServiceIconBadge } from "@/components/ui/DaylightGraphics";
import { SpeakButton } from "@/components/ui/SpeakButton";

export function generateStaticParams() {
  const items = getServices().items;
  return (["mr", "en"] as const).flatMap((locale) => items.map((s) => ({ locale, slug: s.id })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const svc = getServices().items.find((s) => s.id === slug);
  if (!svc) return {};
  return { title: pickText(svc.title, lang), description: pickText(svc.summary, lang), alternates: buildAlternates(lang, `/seva/${slug}`) };
}

export default async function SevaDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const village = getVillage();
  const svc = getServices().items.find((s) => s.id === slug);
  if (!svc) notFound();

  return (
    <div className="sm-container max-w-4xl space-y-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a href={localePath(lang, "/seva")} className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-bold text-[#047857] hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{dict.site.back}</span>
        </a>
        <PrintButton dict={dict} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <ServiceIconBadge id={svc.id} size="md" />
          <h1 className="font-display text-4xl text-[#0F172A] sm:text-5xl">{pickText(svc.title, lang)}</h1>
        </div>
        <SpeakButton
          lang={lang}
          text={`${pickText(svc.title, lang)}. ${pickText(svc.summary, lang)}. ${svc.documents.map((d) => pickText(d, lang)).join(". ")}`}
          listenLabel={dict.speak.listen}
          stopLabel={dict.speak.stop}
        />
      </div>

      <section className="sm-card space-y-2 p-6">
        <h2 className="font-display text-2xl text-[#0F172A]">{dict.seva.purpose}</h2>
        <p className="text-base text-[#334155]">{pickText(svc.summary, lang)}</p>
        {svc.id === "namuna-8" ? (
          <p className="mt-2 flex items-start gap-2 rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-3 text-sm font-semibold text-[#9A3412]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{dict.seva.namunaWarn}</span>
          </p>
        ) : null}
      </section>

      {svc.charter ? (
        <section className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[22px] border border-[#BAE6FD] bg-[#F0F9FF] p-5 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#075985]">
              <Clock className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
              <span>{dict.seva.timeLabel}</span>
            </div>
            <div className="mt-1 text-2xl font-bold text-[#0F172A]">{pickText(svc.charter.time, lang)}</div>
          </div>
          <div className="rounded-[22px] border border-[#A7F3D0] bg-[#ECFDF5] p-5 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#065F46]">
              <IndianRupee className="h-4 w-4 text-[#047857]" aria-hidden="true" />
              <span>{dict.seva.feeLabel}</span>
            </div>
            <div className="mt-1 text-2xl font-bold text-[#0F172A]">{pickText(svc.charter.fee, lang)}</div>
          </div>
          <div className="rounded-[22px] border border-[#FDBA74] bg-[#FFF7ED] p-5 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9A3412]">
              <MapPin className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
              <span>{dict.seva.whereLabel}</span>
            </div>
            <div className="mt-1 text-sm font-bold text-[#0F172A]">{pickText(svc.charter.where, lang)}</div>
          </div>
        </section>
      ) : null}

      {svc.documents.length > 0 ? (
        <section id="documents" className="sm-card space-y-3 p-6">
          <h2 className="font-display text-2xl text-[#0F172A]">{dict.seva.documents}</h2>
          <ServiceChecklistClient items={svc.documents.map((d) => pickText(d, lang))} />
        </section>
      ) : null}

      {svc.eligibility.mr ? (
        <section className="sm-card space-y-2 p-6">
          <h2 className="font-display text-2xl text-[#0F172A]">{dict.seva.eligibility}</h2>
          <p className="text-sm leading-relaxed text-[#334155]">{pickText(svc.eligibility, lang)}</p>
        </section>
      ) : null}

      <section className="sm-card space-y-3 p-6">
        <h2 className="font-display text-2xl text-[#0F172A]">{dict.seva.howToApply}</h2>
        <ol className="space-y-1.5 text-sm text-[#334155]">
          <li>{dict.seva.stepOffice}</li>
          {svc.applyLinks.includes("portal") ? <li>{dict.seva.stepPortal}</li> : null}
          {svc.applyLinks.includes("crs") ? <li>{dict.seva.stepCrs}</li> : null}
        </ol>
        {svc.applyLinks.length > 0 ? (
          <div className="flex flex-wrap gap-3 pt-2">
            {svc.applyLinks.includes("portal") ? (
              <ExternalAction href={village.officialPortals.aapleSarkarCitizenServices} srHint={dict.site.external} className="min-h-[46px] rounded-full bg-[#047857] px-5 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#065F46]">
                {dict.seva.applyPortal}
              </ExternalAction>
            ) : null}
            {svc.applyLinks.includes("crs") ? (
              <ExternalAction href={village.officialPortals.civilRegistrationSystem} srHint={dict.site.external} className="min-h-[46px] rounded-full border border-[#CBD5E1] bg-white px-5 py-2 text-sm font-bold text-[#0F172A] shadow-sm hover:border-[#047857] hover:bg-[#ECFDF5]">
                {dict.seva.applyCrs}
              </ExternalAction>
            ) : null}
          </div>
        ) : null}
      </section>

      {svc.charter ? (
        <section className="sm-card p-6">
          <h2 className="mb-3 font-display text-2xl text-[#0F172A]">{dict.seva.appealTitle}</h2>
          <dl className="grid gap-3 text-sm sm:grid-cols-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <dt className="text-xs text-[#334155]">{dict.seva.officer}</dt>
              <dd className="mt-1 font-bold text-[#0F172A]">{pickText(svc.charter.officer, lang)}</dd>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <dt className="text-xs text-[#334155]">{dict.seva.firstAppeal}</dt>
              <dd className="mt-1 font-bold text-[#0F172A]">{pickText(svc.charter.firstAppeal, lang)}</dd>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <dt className="text-xs text-[#334155]">{dict.seva.secondAppeal}</dt>
              <dd className="mt-1 font-bold text-[#0F172A]">{pickText(svc.charter.secondAppeal, lang)}</dd>
            </div>
          </dl>
        </section>
      ) : null}

      <SourceChip text={dict.seva.charterSource} dict={dict} />
    </div>
  );
}
