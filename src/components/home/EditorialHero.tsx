"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Droplets, Search, Sparkles } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { TopographicBackdrop } from "../ui/DaylightGraphics";
import { SpeakButton } from "../ui/SpeakButton";
import { openCommandPalette } from "../chrome/CommandPalette";

export function EditorialHero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden pt-6 pb-10 sm:pt-10 sm:pb-12">
      {/* Subtle sunlit Sahyadri topographic vector contours */}
      <TopographicBackdrop className="absolute inset-x-0 top-0 h-full w-full" />

      <div className="sm-container relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left editorial column — immediate opacity:1 first paint */}
        <motion.div
          initial={false}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="min-w-0 space-y-5 lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-bold text-[#065F46] shadow-sm">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#047857]" />
            </span>
            <span>{dict.site.established}</span>
          </div>

          <h1 className="break-words font-display text-3xl leading-[1.2] text-[#0F172A] sm:text-5xl lg:text-[56px]">
            {dict.site.heroTitle}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
            {dict.site.heroSubtitle}
          </p>

          {/* Glowing daylight command search trigger */}
          <button
            type="button"
            onClick={openCommandPalette}
            data-testid="hero-search-trigger"
            className="flex min-h-[56px] w-full max-w-xl items-center justify-between gap-3 rounded-2xl border border-[#CBD5E1] bg-white px-4 py-3 text-left shadow-md shadow-sky-900/5 transition hover:border-[#047857] hover:shadow-lg hover:shadow-emerald-900/10"
          >
            <span className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
                <Search className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate text-sm font-medium text-[#334155] sm:text-base">
                {dict.site.heroSearchPrompt}
              </span>
            </span>
            <kbd className="hidden shrink-0 rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] px-2 py-1 text-xs font-bold text-[#0F172A] lg:inline-block">
              {dict.command.shortcut}
            </kbd>
          </button>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={localePath(lang, "/seva")}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#047857] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:bg-[#065F46]"
            >
              <span>{dict.home.heroCtaPrimary}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <SpeakButton
              lang={lang}
              text={`${dict.site.heroTitle}. ${dict.site.heroSubtitle}`}
              listenLabel={dict.speak.listen}
              stopLabel={dict.speak.stop}
              className="min-h-[50px]"
            />
            <a
              href={localePath(lang, "/karbhar")}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-bold text-[#0F172A] shadow-sm transition hover:border-[#047857] hover:bg-[#ECFDF5] hover:text-[#065F46]"
            >
              <span>{dict.home.heroCtaSecondary}</span>
            </a>
          </div>
        </motion.div>

        {/* Right crisp white-framed tank showcase with bright frosted-white telemetry chip */}
        <motion.div
          initial={false}
          animate={{ scale: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="min-w-0 lg:col-span-6"
        >
          <figure className="relative w-full max-w-full overflow-hidden rounded-[28px] border-4 border-white bg-[#E0F2FE] shadow-2xl shadow-sky-900/15">
            <div className="relative aspect-[16/11] w-full">
              <Image
                src="/media/video/jalyukta-tank.jpg"
                alt={
                  lang === "mr"
                    ? "पावसाळी धुक्यातील नळवणे पाझर तलाव आणि हिरव्या टेकड्या"
                    : "Misty monsoon percolation tank surrounded by green hills in Nalavane"
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/25 via-transparent to-transparent" />
            </div>

            {/* Top-right sunlit village stat pill */}
            <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white bg-white/92 px-3.5 py-1.5 text-xs font-bold text-[#065F46] shadow-md backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
              <span>{lang === "mr" ? "१८ वाड्या · आणे पठार" : "18 Hamlets · Ane Plateau"}</span>
            </div>

            {/* Bright frosted-white glass telemetry chip */}
            <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2 sm:inset-x-4 sm:bottom-4">
              <div className="flex max-w-full min-w-0 items-center gap-2.5 rounded-2xl border border-white bg-white/95 px-3 py-2 text-[#0F172A] shadow-lg backdrop-blur-md sm:gap-3 sm:px-4 sm:py-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0369A1] sm:h-10 sm:w-10">
                  <Droplets className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-[#0369A1]">
                    {dict.home.heroTelemetryTitle}
                  </div>
                  <div className="mt-0.5 text-xs font-bold leading-snug text-[#0F172A] sm:text-base">
                    {dict.home.heroTelemetryValue}
                  </div>
                </div>
              </div>
            </div>
          </figure>
          <p className="mt-2.5 text-right text-xs font-medium text-[#334155]">
            {dict.home.heroPhotoCredit}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
