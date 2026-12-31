import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Droplets, ShieldAlert } from "lucide-react";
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
      ? "नळवणे दुष्काळ आणि पाणीटंचाईला तोंड देण्याचे प्रयत्न"
      : "Drought Resilience in Nalavane, Junnar";
  const description =
    lang === "mr"
      ? "२०१७ मधील जलयुक्त नळवणे प्रवास, २०२६ मधील तलाव खोलीकरण व पाणीटंचाईच्या नोंदी आणि ग्रामस्थांचे प्रयत्न."
      : "Documented 2017 watershed story, June 2026 tank desilting reports, September 2026 kharif scarcity context, and community resilience in Nalavane.";
  return {
    title,
    description,
    alternates: buildAlternates(lang, "/jalyukta/drought-resilience"),
    openGraph: { title, description, type: "article" },
  };
}

export default async function DroughtResiliencePage({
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
        name: dict.jalyukta.title,
        item: `${origin}${localePath(lang, "/jalyukta")}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: lang === "mr" ? "दुष्काळ व पाणीटंचाई माहिती" : "Drought Resilience",
        item: `${origin}${localePath(lang, "/jalyukta/drought-resilience")}`,
      },
    ],
  };

  const title =
    lang === "mr"
      ? "दुष्काळ आणि पाणीटंचाईला तोंड देण्याचे प्रयत्न"
      : "Drought Resilience in Nalavane, Junnar";
  const intro =
    lang === "mr"
      ? "आणे पठारावर पाऊस कमी पडतो. या पानावर २०१७ पासूनच्या पाणी अडवण्याच्या प्रयत्नांची व २०२६ मधील टंचाईच्या खऱ्या नोंदी दिल्या आहेत."
      : "The Ane plateau receives limited rainfall. This page brings together dated watershed efforts since 2017 alongside reported 2026 scarcity records.";

  return (
    <div className="sm-container max-w-4xl space-y-8 py-10">
      <JsonLd data={breadcrumbSchema} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={localePath(lang, "/jalyukta")}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#0369A1] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{dict.jalyukta.title}</span>
        </a>
        <SpeakButton
          lang={lang}
          text={`${title}. ${intro}`}
          listenLabel={dict.speak.listen}
          stopLabel={dict.speak.stop}
        />
      </div>

      <header className="space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-1 text-xs font-bold text-[#075985]">
          <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === "mr" ? "दिनांकित नोंदी · नळवणे" : "Dated Records · Nalavane"}</span>
        </div>
        <h1 className="font-display text-4xl text-[#0F172A] sm:text-5xl">{title}</h1>
        <p className="text-base leading-relaxed text-[#334155] sm:text-lg">{intro}</p>
      </header>

      <ol className="space-y-4">
        <li className="sm-card space-y-1.5 border-l-4 border-l-[#0369A1] p-6">
          <div className="text-xs font-bold text-[#0369A1]">2017</div>
          <h2 className="font-display text-2xl text-[#0F172A]">
            {lang === "mr" ? "जलयुक्त नळवणे माहितीपट" : "Jalyukta Nalavane Documentary"}
          </h2>
          <p className="text-sm text-[#334155]">
            {lang === "mr"
              ? "२०१७ मध्ये तयार झालेला हा माहितीपट ग्रामस्थांच्या पाणी अडवण्याच्या प्रयत्नांचा ऐतिहासिक अनुभव दाखवतो."
              : "Produced in 2017, this film records the community's historical watershed effort on the plateau."}
          </p>
        </li>

        <li className="sm-card space-y-1.5 border-l-4 border-l-[#047857] p-6">
          <div className="text-xs font-bold text-[#047857]">{lang === "mr" ? "जून २०२६" : "June 2026"}</div>
          <h2 className="font-display text-2xl text-[#0F172A]">
            {lang === "mr" ? "मोरशेत व पळसठिका तलाव खोलीकरण" : "Morshet & Palasthika Tank Desilting"}
          </h2>
          <p className="text-sm text-[#334155]">
            {lang === "mr"
              ? "पुढारी (२८ जून २०२६) बातमीनुसार खोलीकरणाचे काम झाले. मथळा व मूळ मजकुरातील साठा आकडे मोजमाप वहीवरून पडताळणी बाकी आहेत."
              : "Reported by Pudhari (28 June 2026). Storage figures printed in headline vs. body text remain pending reconciliation against the official measurement book."}
          </p>
        </li>

        <li className="sm-card space-y-1.5 border-l-4 border-l-[#C2410C] p-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9A3412]">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === "mr" ? "सप्टेंबर २०२६" : "September 2026"}</span>
          </div>
          <h2 className="font-display text-2xl text-[#0F172A]">
            {lang === "mr" ? "खरीप टंचाई व चारा परिस्थिती" : "Kharif Shortage & Fodder Report"}
          </h2>
          <p className="text-sm text-[#334155]">
            {lang === "mr"
              ? "ही वर्तमानपत्रातील दिनांकित नोंद आहे — थेट टँकर किंवा अधिकृत सूचना ग्रामपंचायत कार्यालयाकडून तपासावी."
              : "Dated newspaper report — check with the Gram Panchayat office for live tanker logs or official advisories."}
          </p>
        </li>
      </ol>

      <section className="flex flex-wrap gap-3">
        <a
          href={localePath(lang, "/gaav/agriculture")}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#047857] px-5 py-2 text-sm font-bold text-white hover:bg-[#065F46]"
        >
          <span>{lang === "mr" ? "शेती व ठिबक सिंचन" : "Agriculture & Drip Irrigation"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={localePath(lang, "/karbhar/notices/news-drought-2026")}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2 text-sm font-bold text-[#0F172A] hover:border-[#0369A1] hover:bg-[#F0F9FF]"
        >
          <span>{lang === "mr" ? "सप्टेंबर २०२६ बातमी नोंद" : "Read Sep 2026 Press Record"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
