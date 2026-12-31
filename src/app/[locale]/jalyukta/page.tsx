import Image from "next/image";
import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { buildAlternates, isLocale, localePath, pickText, type Locale } from "@/i18n/config";
import { formatDate, formatNumber } from "@/i18n/format";
import { getDictionary, getWaterStory } from "@/data/loaders";
import { ScrollyWatershed } from "@/components/jalyukta/ScrollyWatershed";
import { HamletWaterExplorer } from "@/components/jalyukta/HamletWaterExplorer";
import { CinemaVideoCard } from "@/components/jalyukta/CinemaVideoCard";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  return { title: dict.jalyukta.title, description: dict.jalyukta.subtitle, alternates: buildAlternates(lang, "/jalyukta") };
}

export default async function JalyuktaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const w = getWaterStory();

  const months =
    lang === "mr"
      ? ["जून", "जुलै", "ऑग", "सप्टें", "ऑक्टो", "नोव्हें", "डिसें", "जाने", "फेब्रु", "मार्च", "एप्रि", "मे"]
      : ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity:
      lang === "mr"
        ? [
            {
              "@type": "Question",
              name: "नळवणे गावात कोणते प्रमुख पाझर तलाव आहेत?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "मोरशेत, पळसठिका आणि सुरकुलवाडी हे तीन प्रमुख पाझर तलाव नळवणे गावातील जलसंवर्धनाचा आधार आहेत.",
              },
            },
            {
              "@type": "Question",
              name: "जलयुक्त नळवणे माहितीपट कसा पहावा?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "पाणी कहाणी पानावर जाऊन 'गावाचा व्हिडिओ पहा' बटनावर दाबल्यावर YouTube माहितीपट लोड होतो.",
              },
            },
          ]
        : [
            {
              "@type": "Question",
              name: "Which are the main percolation tanks in Nalavane village?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Morshet, Palasthika, and Surkulwadi percolation tanks anchor water conservation in Nalavane on the Ane plateau.",
              },
            },
            {
              "@type": "Question",
              name: "How can I watch the Jalyukta Nalavane documentary?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "On the Water Story page, tap 'Watch village video' to load the YouTube documentary on demand.",
              },
            },
          ],
  };

  return (
    <div className="sm-container space-y-14 py-10">
      <JsonLd data={faqSchema} />
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <h1 className="font-display text-4xl text-[#0F172A] sm:text-5xl">{dict.jalyukta.title}</h1>
          <p className="text-base text-[#334155] sm:text-lg">{dict.jalyukta.subtitle}</p>
        </div>
        <SpeakButton
          lang={lang}
          text={`${dict.jalyukta.title}. ${dict.jalyukta.subtitle} ${dict.jalyukta.handpumpBody}`}
          listenLabel={dict.speak.listen}
          stopLabel={dict.speak.stop}
        />
      </header>

      <ScrollyWatershed lang={lang} dict={dict} steps={w.steps} />

      <div className="flex flex-wrap gap-3">
        <a
          href={localePath(lang, "/jalyukta/drought-resilience")}
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-5 py-2 text-xs font-bold text-[#075985] shadow-sm transition hover:bg-[#E0F2FE]"
        >
          {lang === "mr" ? "दुष्काळ व पाणीटंचाई माहिती पहा →" : "Read Drought Resilience Guide →"}
        </a>
        <a
          href={localePath(lang, "/gaav/agriculture")}
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-5 py-2 text-xs font-bold text-[#065F46] shadow-sm transition hover:bg-[#D1FAE5]"
        >
          {lang === "mr" ? "नळवणे शेती व ठिबक सिंचन →" : "Agriculture & Drip Irrigation →"}
        </a>
      </div>

      {/* 12-Month Hydrograph */}
      <section id="hydrograph" className="sm-card space-y-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl text-[#0F172A]">{dict.jalyukta.hydroTitle}</h2>
          <div className="flex items-center gap-4 text-xs font-semibold text-[#334155]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-gradient-to-b from-[#0284C7] to-[#0369A1]" />
              {dict.jalyukta.wet}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-[#CBD5E1] bg-[#F1F5F9]" />
              {dict.jalyukta.dry}
            </span>
          </div>
        </div>

        <ul className="space-y-6">
          {w.tanks.map((tank) => (
            <li key={tank.id} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#0F172A]">{pickText(tank.name, lang)}</h3>
                <span className="rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-1 text-xs font-bold text-[#075985]">
                  {pickText(tank.badge, lang)}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
                {months.map((m, idx) => (
                  <div
                    key={m}
                    className={`flex min-h-[36px] items-center justify-center rounded-lg text-[11px] font-bold ${
                      idx < tank.activeMonths
                        ? "bg-gradient-to-b from-[#0284C7] to-[#0369A1] text-white shadow-sm"
                        : "border border-[#E2E8F0] bg-[#F1F5F9] text-[#334155]"
                    }`}
                  >
                    {m}
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[#334155]">{pickText(tank.detail, lang)}</p>
            </li>
          ))}
        </ul>

        <p className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] px-4 py-2.5 text-xs font-semibold text-[#9A3412]">
          {dict.jalyukta.morshetNote}
        </p>

        <div className="border-t border-[#E2E8F0] pt-5">
          <h3 className="mb-3 text-base font-bold text-[#0F172A]">{dict.jalyukta.structuresTitle}</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {w.structures.map((st, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-4 text-center"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-[#0EA5E9]" aria-hidden="true" />
                <div className="tabular-nums text-3xl font-extrabold text-[#0369A1]">
                  {formatNumber(st.value, lang)}
                </div>
                <div className="mt-1 text-xs font-bold text-[#065F46]">{pickText(st.label, lang)}</div>
                <div className="text-[11px] text-[#334155]">{pickText(st.source, lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Hamlet Water Explorer */}
      <section className="space-y-5">
        <div className="max-w-3xl space-y-1">
          <h2 className="font-display text-3xl text-[#0F172A]">{dict.jalyukta.hamletTitle}</h2>
          <p className="text-sm text-[#334155]">{dict.jalyukta.hamletSubtitle}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="sm-card space-y-1 border-l-4 border-l-[#EA580C] p-5">
            <h3 className="text-sm font-bold text-[#0F172A]">{dict.jalyukta.handpumpTitle}</h3>
            <p className="text-sm text-[#334155]">{dict.jalyukta.handpumpBody}</p>
          </div>
          <div className="sm-card space-y-1 border-l-4 border-l-[#0EA5E9] p-5">
            <h3 className="text-sm font-bold text-[#0F172A]">{dict.jalyukta.mahajalTitle}</h3>
            <p className="text-sm text-[#334155]">{pickText(w.mahajalNote, lang)}</p>
          </div>
        </div>

        <HamletWaterExplorer lang={lang} dict={dict} zones={w.hamletWaterZones} />

        <div className="rounded-[22px] border border-[#FECACA] bg-[#FEF2F2] p-5 sm:p-6">
          <h3 className="inline-flex items-center gap-2 text-base font-bold text-[#991B1B]">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            <span>{dict.jalyukta.acuteTitle}</span>
          </h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {w.acuteScarcityHamlets.map((a, idx) => (
              <li key={idx} className="rounded-xl border border-[#FECACA] bg-white p-3.5 text-xs shadow-sm">
                <div className="font-bold text-[#0F172A]">{pickText(a.place, lang)}</div>
                <div className="mt-0.5 text-[#334155]">{pickText(a.note, lang)}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Press & Documentary Cinema */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-3xl text-[#0F172A]">{dict.jalyukta.mediaTitle}</h2>
          <p className="text-xs text-[#334155]">{pickText(w.pressNote, lang)}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {w.cards.map((card) => (
            <article key={card.id} className="sm-card space-y-4 p-5 sm:p-6">
              <div className="text-xs font-bold text-[#C2410C]">
                {pickText(card.source, lang)} · {formatDate(card.date, lang)}
              </div>
              <h3 className="font-display text-2xl text-[#0F172A]">{pickText(card.title, lang)}</h3>
              {card.embedUrl && card.watchUrl && card.image ? (
                <CinemaVideoCard
                  title={pickText(card.title, lang)}
                  poster={card.image}
                  embedUrl={card.embedUrl}
                  watchUrl={card.watchUrl}
                  dict={dict}
                />
              ) : card.image ? (
                <div className="overflow-hidden rounded-2xl border-2 border-[#E2E8F0]">
                  <Image
                    src={card.image}
                    alt={pickText(card.title, lang)}
                    width={938}
                    height={488}
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="h-auto w-full object-cover"
                  />
                </div>
              ) : null}
              <p className="text-sm leading-relaxed text-[#334155]">{pickText(card.body, lang)}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
