import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import { SAMRUDDHA_SCHEME, SCHEME_GROUPS, SCHEME_INTRO } from "@/lib/profile";
import { PRESS_PHOTOS } from "@/lib/story";
import { SITE, localeHref } from "@/lib/site";
import { Breadcrumbs, ExternalAnchor, UpdatedLine } from "./bits";
import { MediaFigure } from "./media-figure";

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
        {PRESS_PHOTOS.filter((photo) => photo.id === "press-photo-drip").map((photo) => (
          <MediaFigure
            key={photo.id}
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={tx(photo.alt, locale)}
            caption={tx(photo.caption, locale)}
            sizes="(min-width: 800px) 720px, 100vw"
          />
        ))}
        <section className="card" id="samruddha">
          <h2>{tx(SAMRUDDHA_SCHEME.title, locale)}</h2>
          <p>{tx(SAMRUDDHA_SCHEME.resolution, locale)}</p>
          <p>{tx(SAMRUDDHA_SCHEME.until, locale)}</p>
          <p>{tx(SAMRUDDHA_SCHEME.bands, locale)}</p>
          <p>{tx(SAMRUDDHA_SCHEME.item, locale)}</p>
          <p><strong>{tx(SAMRUDDHA_SCHEME.score, locale)}</strong></p>
          <p>
            <ExternalAnchor href={SAMRUDDHA_SCHEME.link}>{SAMRUDDHA_SCHEME.link}</ExternalAnchor>
          </p>
        </section>
        {SCHEME_GROUPS.map((group) => (
          <section className="card" key={group.title.mr}>
            <h2>{tx(group.title, locale)}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.mr}>{tx(item, locale)}</li>
              ))}
            </ul>
          </section>
        ))}
        <p>
          {locale === "en"
            ? "Drip irrigation, farm ponds, and watershed works are looked up on the department portal. Newspaper mentions stay labelled as press reports on the village water story."
            : "ठिबक सिंचन, शेततळे आणि जलसंधारण विभागीय पोर्टलवर शोधा. वर्तमानपत्रातील उल्लेख गाव पाणी कहाणीवर बातमी म्हणून आहेत."}{" "}
          <a href={localeHref(locale, "/village/story")}>{locale === "en" ? "Village water story" : "गावाची पाणी कहाणी"}</a>
        </p>
        <p>
          <ExternalAnchor href={SITE.namoShetkari}>
            {locale === "en" ? "Namo Shetkari portal" : "नमो शेतकरी पोर्टल"}
          </ExternalAnchor>
        </p>
        <p><a href={localeHref(locale, "/services")}>{locale === "en" ? "Back to services" : "सेवांकडे परत"}</a></p>
        <UpdatedLine locale={locale} iso="2026-12-18" />
      </div>
    </div>
  );
}
