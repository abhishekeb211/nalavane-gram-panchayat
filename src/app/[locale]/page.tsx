import type { Metadata } from "next";
import { AlertTriangle, ArrowRight, Bell } from "lucide-react";
import { buildAlternates, isLocale, localePath, pickText, type Locale } from "@/i18n/config";
import {
  getDictionary,
  getNotices,
  getServices,
  getTransparency,
  getVillage,
  getWaterStory,
} from "@/data/loaders";
import { EditorialHero } from "@/components/home/EditorialHero";
import { QuickActionTiles } from "@/components/home/QuickActionTiles";
import { BentoCitizenDesk } from "@/components/home/BentoCitizenDesk";
import { GrProgressRing } from "@/components/home/GrProgressRing";
import { WaterShowcaseBand } from "@/components/home/WaterShowcaseBand";
import { VillageStrip } from "@/components/home/VillageStrip";
import { HeritageSplit } from "@/components/home/HeritageSplit";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  return {
    title: `${dict.site.name} — ${dict.site.heroTitle}`,
    description: dict.site.heroSubtitle,
    alternates: buildAlternates(lang, "/"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const village = getVillage();
  const services = getServices().items;
  const transparency = getTransparency().items;
  const notices = getNotices();
  const water = getWaterStory();

  const published = transparency.filter((t) => t.status === "published").length;
  const partial = transparency.filter((t) => t.status === "partial").length;
  const pending = transparency.filter((t) => t.status === "pending").length;

  return (
    <div>
      {notices.urgentAlert ? (
        <div className="bg-[#B91C1C] text-white" role="alert">
          <div className="sm-container flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm font-bold">
            <span className="inline-flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{pickText(notices.urgentAlert.headline, lang)}</span>
            </span>
            {notices.urgentAlert.href ? (
              <a href={localePath(lang, notices.urgentAlert.href)} className="underline">
                {dict.site.readMore}
              </a>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="flex flex-col">
        <div className="order-2 lg:order-1">
          <EditorialHero lang={lang} dict={dict} />
        </div>
        <div className="order-1 pt-4 lg:order-2 lg:pt-0">
          <QuickActionTiles lang={lang} dict={dict} />
        </div>
      </div>

      {/* Asymmetric 12-column Daylight Bento Grid */}
      <section className="sm-container py-4">
        <div className="grid gap-5 lg:grid-cols-12">
          <BentoCitizenDesk lang={lang} dict={dict} services={services} />

          <GrProgressRing
            lang={lang}
            dict={dict}
            published={published}
            partial={partial}
            pending={pending}
            total={transparency.length}
          />

          <div className="flex flex-col justify-between gap-4 rounded-[22px] border border-[#FDBA74]/80 bg-gradient-to-br from-white via-[#FFFBEB] to-[#FFF7ED] p-6 shadow-sm lg:col-span-3">
            <div className="space-y-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#C2410C] ring-1 ring-[#FDBA74]">
                <Bell className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl text-[#0F172A]">{dict.home.pulseTitle}</h2>
              <p className="text-sm leading-relaxed text-[#334155]">{dict.home.pulseBody}</p>
            </div>
            <a
              href={localePath(lang, "/karbhar#notices")}
              className="inline-flex min-h-[44px] items-center justify-between rounded-full bg-[#C2410C] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#9A3412]"
            >
              <span>{dict.home.pulseCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <WaterShowcaseBand
        lang={lang}
        dict={dict}
        tanks={water.tanks}
        structures={water.structures}
      />

      <VillageStrip
        lang={lang}
        dict={dict}
        census={village.censusSnapshot}
        brief={village.briefSnapshot}
      />

      <HeritageSplit lang={lang} dict={dict} />
    </div>
  );
}
