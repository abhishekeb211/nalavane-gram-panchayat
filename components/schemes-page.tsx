import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import { SAMRUDDHA_SCHEME, SCHEME_GROUPS, SCHEME_INTRO } from "@/lib/profile";
import { PRESS_PHOTOS } from "@/lib/story";
import { SITE, localeHref } from "@/lib/site";
import type { Locale, LocalText } from "@/lib/types";
import { Breadcrumbs, ExternalAnchor, SourceStatus, UpdatedLine } from "./bits";
import { SamruddhaRubricChart } from "./civic-visuals";
import { MediaFigure } from "./media-figure";

const STATUS_TAILS: Record<Locale, string[]> = {
  mr: [
    "ती बातमी ग्रामपंचायतीची लाभार्थी यादी नाही.",
    "पुढारी, २८ जून २०२६, मधील तलाव बातम्या ग्रामपंचायत ठराव नाहीत.",
  ],
  en: [
    "That report is not a Gram Panchayat beneficiary list.",
    "The Pudhari tank reports of 28 June 2026 are not Gram Panchayat resolutions.",
  ],
};

function SchemeItems({ locale, items }: { locale: Locale; items: LocalText[] }) {
  return (
    <ul>
      {items.map((item) => {
        const full = tx(item, locale);
        const status = STATUS_TAILS[locale].find((tail) => full.endsWith(tail));
        if (!status) return <li key={item.mr}>{full}</li>;
        const lead = full.slice(0, -status.length).trim();
        const dateInLead = lead.includes("2026") || lead.includes("२०२६");
        const visibleSource = !dateInLead && (status.includes("28 June 2026") || status.includes("२८ जून २०२६"))
          ? (locale === "en" ? "Pudhari, 28 June 2026." : "पुढारी, २८ जून २०२६.")
          : "";
        return (
          <li key={item.mr}>
            {lead}
            {visibleSource ? ` ${visibleSource}` : ""}
            <SourceStatus locale={locale}>
              <p>{status}</p>
            </SourceStatus>
          </li>
        );
      })}
    </ul>
  );
}

export async function SchemesPage() {
  const locale = await getLocale();
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs
          locale={locale}
          items={[
            { href: "/", label: "मुखपृष्ठ" },
            { href: "/services", label: "नागरिक सेवा" },
            { label: "शासकीय योजना" },
          ]}
        />
        <h1>{locale === "en" ? "Government schemes" : "शासकीय योजना"}</h1>
        <p>{tx(SCHEME_INTRO, locale)}</p>
        <section className="card" id="samruddha">
          <h2>{tx(SAMRUDDHA_SCHEME.title, locale)}</h2>
          <p>{tx(SAMRUDDHA_SCHEME.resolution, locale)}</p>
          <p>{tx(SAMRUDDHA_SCHEME.until, locale)}</p>
          <SamruddhaRubricChart locale={locale} />
          <p>{tx(SAMRUDDHA_SCHEME.bands, locale)}</p>
          <p>{tx(SAMRUDDHA_SCHEME.item, locale)}</p>
          <p>{tx(SAMRUDDHA_SCHEME.marks, locale)}</p>
          <p className="pending-note"><strong>{tx(SAMRUDDHA_SCHEME.score, locale)}</strong></p>
          <p>
            <ExternalAnchor href={SAMRUDDHA_SCHEME.link}>{SAMRUDDHA_SCHEME.link}</ExternalAnchor>
          </p>
        </section>
        {SCHEME_GROUPS.map((group) => (
          <section className="card" key={group.title.mr}>
            <h2>{tx(group.title, locale)}</h2>
            <SchemeItems locale={locale} items={group.items} />
          </section>
        ))}
        <section className="card band-water" id="drip-press">
          <h2>{locale === "en" ? "Drip and sprinkler sets" : "ठिबक आणि तुषार संच"}</h2>
          {PRESS_PHOTOS.filter((photo) => photo.id === "press-photo-drip").map((photo) => (
            <MediaFigure
              key={photo.id}
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={tx(photo.alt, locale)}
              caption={tx(photo.caption, locale)}
              sizes="(min-width: 800px) 720px, 100vw"
              cutout
            />
          ))}
          <p>
            {locale === "en"
              ? "Drip irrigation, farm ponds, and watershed works are looked up on the department portal. This photograph belongs with the newspaper drip report on the village water story, not with the website criterion above."
              : "ठिबक सिंचन, शेततळे आणि जलसंधारण विभागीय पोर्टलवर शोधा. हे छायाचित्र गाव पाणी कहाणीवरील ठिबक बातमीचे आहे. वरील वेबसाइट निकषाचे नाही."}{" "}
            <a href={localeHref(locale, "/village/story#press-drip")}>{locale === "en" ? "Village water story" : "गावाची पाणी कहाणी"}</a>
          </p>
        </section>
        <p>
          <ExternalAnchor href={SITE.namoShetkari}>
            {locale === "en" ? "Namo Shetkari portal" : "नमो शेतकरी पोर्टल"}
          </ExternalAnchor>
        </p>
        <p><a href={localeHref(locale, "/services")}>{locale === "en" ? "Back to services" : "सेवांकडे परत"}</a></p>
        <UpdatedLine locale={locale} iso="2026-12-29" />
      </div>
    </div>
  );
}
