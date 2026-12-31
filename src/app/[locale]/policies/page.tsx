import type { Metadata } from "next";
import { buildAlternates, isLocale, localePath, pickText, type Locale } from "@/i18n/config";
import { getDictionary, getServices, getWorks } from "@/data/loaders";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  return { title: dict.policies.title, description: dict.policies.subtitle, alternates: buildAlternates(lang, "/policies") };
}

export default async function PoliciesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const services = getServices().items;
  const works = getWorks().items;

  return (
    <div className="sm-container max-w-4xl space-y-8 py-10">
      <header className="space-y-2">
        <h1 className="font-display text-4xl text-[#0F172A]">{dict.policies.title}</h1>
        <p className="text-base text-[#334155]">{dict.policies.subtitle}</p>
      </header>

      <section id="accessibility" className="sm-card space-y-2 p-6 text-sm text-[#334155]">
        <h2 className="font-display text-2xl text-[#0F172A]">{dict.policies.tabAccess}</h2>
        <p>
          {lang === "mr"
            ? "हे संकेतस्थळ GIGW 3.0 व WCAG 2.1 AA सुलभता मानकांनुसार तयार केले आहे. वरच्या पट्टीतील अ± बटणावरून अक्षर आकार व उच्च विरोध मोड बदलता येतो."
            : "This site aligns with GIGW 3.0 and WCAG 2.1 AA accessibility guidelines. Use the A± control in the header for text resizing and high contrast."}
        </p>
      </section>

      <section id="privacy" className="sm-card space-y-2 p-6 text-sm text-[#334155]">
        <h2 className="font-display text-2xl text-[#0F172A]">{dict.policies.tabPrivacy}</h2>
        <p>
          {lang === "mr"
            ? "कोणतीही वैयक्तिक माहिती संकलित केली जात नाही. फक्त भाषा पसंतीसाठी एक lang कुकी आणि वाचन पसंतीसाठी स्थानिक localStorage वापरले जाते."
            : "No personal data is collected. Only a functional lang cookie and local browser storage for reading preferences are used."}
        </p>
      </section>

      <section id="terms" className="sm-card space-y-2 p-6 text-sm text-[#334155]">
        <h2 className="font-display text-2xl text-[#0F172A]">{dict.policies.tabTerms}</h2>
        <p>{dict.footer.disclaimer}</p>
      </section>

      <section id="hyperlink" className="sm-card space-y-2 p-6 text-sm text-[#334155]">
        <h2 className="font-display text-2xl text-[#0F172A]">{dict.policies.tabHyperlink}</h2>
        <p>
          {lang === "mr"
            ? "सर्व बाह्य शासकीय दुवे चिन्हासह दर्शवले आहेत आणि नागरिकांच्या सोयीसाठी त्याच टॅबमध्ये उघडतात."
            : "All external government links carry an external icon and open in the same tab for ease of navigation."}
        </p>
      </section>

      <section id="wim" className="sm-card space-y-2 border-l-4 border-l-[#047857] p-6 text-sm text-[#334155]">
        <h2 className="font-display text-2xl text-[#0F172A]">
          {lang === "mr" ? "वेब माहिती व्यवस्थापक (GIGW 3.0)" : "Web Information Manager (GIGW 3.0)"}
        </h2>
        <p>
          {lang === "mr"
            ? "अधिकृत व्यवस्थापकाचे नाव व फोन नंबर ग्रामपंचायत ऑफिसकडून येणे बाकी आहे. माहितीसाठी किंवा बदलासाठी खालील ऑफिस पत्त्यावर संपर्क साधा:"
            : "Official manager name and phone are awaiting upload from the Gram Panchayat office. For updates or feedback, visit the office contact page:"}
        </p>
        <a
          href={localePath(lang, "/sampark")}
          className="inline-flex min-h-[40px] items-center font-bold text-[#047857] underline underline-offset-4"
        >
          {lang === "mr" ? "ऑफिस पत्ता व संपर्क पहा" : "View office address & contact"}
        </a>
      </section>

      <section id="sitemap" className="sm-card space-y-4 p-6">
        <h2 className="font-display text-2xl text-[#0F172A]">{dict.policies.tabSitemap}</h2>
        <ul className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/", label: dict.nav.home },
            { href: "/seva", label: dict.nav.seva },
            { href: "/karbhar", label: dict.nav.karbhar },
            { href: "/jalyukta", label: dict.nav.jalyukta },
            { href: "/gaav", label: dict.nav.gaav },
            { href: "/sampark", label: dict.nav.sampark },
            ...services.map((s) => ({ href: `/seva/${s.id}`, label: pickText(s.title, lang) })),
            ...works.map((w) => ({ href: `/karbhar/works/${w.id}`, label: pickText(w.title, lang) })),
          ].map((l) => (
            <li key={l.href}>
              <a href={localePath(lang, l.href)} className="font-semibold text-[#047857] hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
