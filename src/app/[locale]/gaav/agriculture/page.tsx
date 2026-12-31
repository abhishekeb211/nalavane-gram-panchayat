import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Droplets, Phone, Sprout } from "lucide-react";
import { buildAlternates, isLocale, localePath, siteBaseUrl, type Locale } from "@/i18n/config";
import { getDictionary } from "@/data/loaders";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const title =
    lang === "mr"
      ? "नळवणे शेती आणि ठिबक सिंचन | जुन्नर, पुणे"
      : "Nalavane Agriculture & Drip Irrigation | Junnar, Pune";
  const description =
    lang === "mr"
      ? "आणे पठारावरील कोरडवाहू शेती, ठिबक-तुषार सिंचन संच वाटप आणि शेतकरी मदत माहिती."
      : "Rainfed farming on the Ane plateau, drip and sprinkler irrigation support, and farmer help resources in Nalavane.";
  return {
    title,
    description,
    alternates: buildAlternates(lang, "/gaav/agriculture"),
    openGraph: { title, description, type: "article" },
  };
}

export default async function AgriculturePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const origin = siteBaseUrl() ?? "https://nalavane-gram-panchayat.vercel.app";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: lang === "mr" ? "मुख्यपृष्ठ" : "Home",
        item: lang === "mr" ? origin : `${origin}/en`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dict.gaav.title,
        item: `${origin}${localePath(lang, "/gaav")}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: lang === "mr" ? "शेती व ठिबक सिंचन" : "Agriculture & Drip Irrigation",
        item: `${origin}${localePath(lang, "/gaav/agriculture")}`,
      },
    ],
  };

  const title =
    lang === "mr" ? "नळवणे शेती आणि ठिबक सिंचन" : "Nalavane Agriculture & Drip Irrigation";
  const intro =
    lang === "mr"
      ? "आणे पठारावर बहुतांश शेती पावसावर अवलंबून आहे. पाणी कमी असल्याने ठिबक व तुषार सिंचनाने पाणी वाचवले जाते."
      : "Most farming on the Ane plateau depends on rainfall. With limited water, drip and sprinkler irrigation help save every drop.";

  return (
    <div className="sm-container max-w-4xl space-y-8 py-10">
      <JsonLd data={breadcrumbSchema} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={localePath(lang, "/gaav")}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#047857] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{dict.gaav.title}</span>
        </a>
        <SpeakButton
          lang={lang}
          text={`${title}. ${intro}`}
          listenLabel={dict.speak.listen}
          stopLabel={dict.speak.stop}
        />
      </div>

      <header className="space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#065F46]">
          <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === "mr" ? "आणे पठार · जुन्नर, पुणे" : "Ane Plateau · Junnar, Pune"}</span>
        </div>
        <h1 className="font-display text-4xl text-[#0F172A] sm:text-5xl">{title}</h1>
        <p className="text-base leading-relaxed text-[#334155] sm:text-lg">{intro}</p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="sm-card space-y-2 p-6">
          <h2 className="font-display text-2xl text-[#0F172A]">
            {lang === "mr" ? "ठिबक व तुषार सिंचन (नोव्हेंबर २०२६)" : "Drip & Sprinkler Kits (Nov 2026)"}
          </h2>
          <p className="text-sm leading-relaxed text-[#334155]">
            {lang === "mr"
              ? "दैनिक प्रभातच्या बातमीनुसार नळवणेतील ३३ शेतकऱ्यांना ठिबक आणि तुषार सिंचन संच वाटण्यात आले. एकूण क्षेत्र व पाणी बचत मोजमाप ऑफिस पडताळणी बाकी आहे."
              : "As reported by Dainik Prabhat, drip and sprinkler irrigation sets were distributed to 33 farmers in Nalavane. Total acreage covered and water-saving measurements remain pending office verification."}
          </p>
        </article>

        <article className="sm-card space-y-2 border-l-4 border-l-[#0369A1] p-6">
          <h2 className="font-display text-2xl text-[#0F172A]">
            {lang === "mr" ? "पशुवैद्यकीय मदत (१९६२)" : "Animal Care Helpline (1962)"}
          </h2>
          <p className="text-sm leading-relaxed text-[#334155]">
            {lang === "mr"
              ? "शेतकऱ्यांच्या जनावरांसाठी २४ तास मोफत पशुवैद्यकीय हेल्पलाईनवर कॉल करता येतो."
              : "Farmers can call the 24×7 toll-free veterinary helpline for livestock care."}
          </p>
          <a
            href="tel:1962"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0369A1] px-4 py-2 text-xs font-bold text-white hover:bg-[#075985]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === "mr" ? "१९६२ वर कॉल करा" : "Call 1962"}</span>
          </a>
        </article>
      </section>

      <section className="flex flex-wrap gap-3">
        <a
          href={localePath(lang, "/jalyukta")}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#047857] px-5 py-2 text-sm font-bold text-white hover:bg-[#065F46]"
        >
          <Droplets className="h-4 w-4" aria-hidden="true" />
          <span>{lang === "mr" ? "पाण्याची माहिती पहा" : "View Water Story"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={localePath(lang, "/jalyukta/drought-resilience")}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2 text-sm font-bold text-[#0F172A] hover:border-[#047857] hover:bg-[#ECFDF5]"
        >
          <span>{lang === "mr" ? "दुष्काळ व पाणीटंचाई माहिती" : "Drought Resilience Guide"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
