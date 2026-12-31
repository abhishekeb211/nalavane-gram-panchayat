import type { Metadata } from "next";
import { buildAlternates, isLocale, type Locale } from "@/i18n/config";
import { getDictionary, getSchemes, getServices } from "@/data/loaders";
import { SevaHubClient } from "@/components/seva/SevaHubClient";
import { SpeakButton } from "@/components/ui/SpeakButton";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  return { title: dict.seva.title, description: dict.seva.subtitle, alternates: buildAlternates(lang, "/seva") };
}

export default async function SevaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const services = getServices();
  const schemes = getSchemes();

  return (
    <div className="sm-container space-y-8 py-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <h1 className="font-display text-4xl text-[#0F172A] sm:text-5xl">{dict.seva.title}</h1>
          <p className="text-base text-[#334155] sm:text-lg">{dict.seva.subtitle}</p>
        </div>
        <SpeakButton
          lang={lang}
          text={`${dict.seva.title}. ${dict.seva.subtitle}`}
          listenLabel={dict.speak.listen}
          stopLabel={dict.speak.stop}
        />
      </header>

      <SevaHubClient
        lang={lang}
        dict={dict}
        services={services.items}
        portalNotes={services.portalAndRevenueNotes}
        schemeIntro={schemes.intro}
        schemeGroups={schemes.groups}
        abhiyan={schemes.samruddhaAbhiyan}
      />
    </div>
  );
}
