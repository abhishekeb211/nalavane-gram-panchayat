import Image from "next/image";
import { ArrowRight, Droplets, Layers, Sprout, Waves } from "lucide-react";
import { localePath, pickText, type Locale, type LocalizedText } from "@/i18n/config";
import { formatNumber } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { TopographicBackdrop, WaveDivider } from "../ui/DaylightGraphics";

const STRUCT_ICONS = [Waves, Layers, Droplets, Sprout];

export function WaterShowcaseBand({
  lang,
  dict,
  tanks,
  structures,
}: {
  lang: Locale;
  dict: Dictionary;
  tanks: { id: string; name: LocalizedText; activeMonths: number; badge: LocalizedText }[];
  structures: { value: number; label: LocalizedText }[];
}) {
  return (
    <section className="relative my-12 overflow-hidden sm-daylight-band text-[#0F172A]">
      <WaveDivider flip fill="#f8fafc" />
      <TopographicBackdrop className="absolute inset-0 h-full w-full opacity-60" />

      <div className="sm-container relative grid gap-10 py-10 sm:py-12 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1 text-xs font-bold text-[#0369A1] shadow-sm">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dict.home.waterBandKicker}</span>
          </div>

          <h2 className="font-display text-3xl text-[#0F172A] sm:text-4xl">
            {dict.home.waterBandTitle}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#334155]">
            {dict.home.waterBandBody}
          </p>

          <ul className="space-y-3.5">
            {tanks.map((tank) => (
              <li
                key={tank.id}
                className="space-y-2 rounded-2xl border border-[#BAE6FD]/80 bg-white/85 p-3.5 shadow-sm backdrop-blur-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-bold text-[#0F172A]">{pickText(tank.name, lang)}</span>
                  <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-xs font-bold text-[#075985]">
                    {pickText(tank.badge, lang)}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E0F2FE]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0369A1] via-[#0EA5E9] to-[#22D3EE]"
                    style={{ width: `${Math.round((tank.activeMonths / 12) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
            {structures.map((st, idx) => {
              const Icon = STRUCT_ICONS[idx % STRUCT_ICONS.length];
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#BAE6FD]/80 bg-white p-3.5 shadow-sm"
                >
                  <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0369A1]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="tabular-nums text-2xl font-extrabold text-[#0369A1]">
                    {formatNumber(st.value, lang)}
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-[#334155]">
                    {pickText(st.label, lang)}
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href={localePath(lang, "/jalyukta")}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0369A1] px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-sky-700/20 transition hover:bg-[#075985]"
          >
            <span>{dict.home.waterBandCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="lg:col-span-6">
          <figure className="overflow-hidden rounded-[26px] border-4 border-white bg-white shadow-2xl shadow-sky-900/12">
            <Image
              src="/media/press/morshet-tank.jpg"
              alt={dict.home.waterPhotoCaption}
              width={938}
              height={488}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="h-auto w-full object-cover"
            />
            <figcaption className="border-t border-[#E2E8F0] bg-white px-4 py-3 text-xs font-medium text-[#334155]">
              {dict.home.waterPhotoCaption}
            </figcaption>
          </figure>
        </div>
      </div>

      <WaveDivider fill="#f8fafc" />
    </section>
  );
}
