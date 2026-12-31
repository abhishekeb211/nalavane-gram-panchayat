import type { Metadata } from "next";
import { buildAlternates, isLocale, type Locale } from "@/i18n/config";
import { getDictionary, getSchemes, getServices } from "@/data/loaders";
import { SevaHubClient } from "@/components/seva/SevaHubClient";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { JsonLd } from "@/components/seo/JsonLd";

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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity:
      lang === "mr"
        ? [
            {
              "@type": "Question",
              name: "नळवणे ग्रामपंचायतीतून जन्म दाखला किती दिवसात मिळतो?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "बाळाचा जन्म दाखला काढायला ७ दिवस व २० रुपये लागतात. ऑनलाइन अर्जही करता येतो.",
              },
            },
            {
              "@type": "Question",
              name: "नमुना ८ आणि ७/१२ मधील फरक काय?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "नमुना ८ हा ग्रामपंचायतीचा घराचा कर उतारा आहे. शेतीचा ७/१२ (८-अ) हा वेगळा महसूल उतारा असतो.",
              },
            },
          ]
        : [
            {
              "@type": "Question",
              name: "How long does a birth certificate take in Nalavane Gram Panchayat?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A birth certificate takes 7 days and Rs 20 as per the Maharashtra RTS service charter.",
              },
            },
            {
              "@type": "Question",
              name: "What is the difference between Namuna 8 and 7/12?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Namuna 8 is the Gram Panchayat house-tax extract. Farm 7/12 (8-A) is a separate revenue land record.",
              },
            },
          ],
  };

  return (
    <div className="sm-container space-y-8 py-10">
      <JsonLd data={faqSchema} />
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
