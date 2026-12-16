import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import { SCHEME_GROUPS, SCHEME_INTRO } from "@/lib/profile";
import { SITE, localeHref } from "@/lib/site";
import { Breadcrumbs, ExternalAnchor, UpdatedLine } from "./bits";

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
        <p className="sample-banner">{tx(SCHEME_INTRO, locale)}</p>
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
          <ExternalAnchor href={SITE.namoShetkari}>
            {locale === "en" ? "Namo Shetkari portal" : "नमो शेतकरी पोर्टल"}
          </ExternalAnchor>
        </p>
        <p><a href={localeHref(locale, "/services")}>{locale === "en" ? "Back to services" : "सेवांकडे परत"}</a></p>
        <UpdatedLine locale={locale} iso="2026-12-16" />
      </div>
    </div>
  );
}
