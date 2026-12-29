import type { ReactNode } from "react";
import { formatDate } from "@/lib/format";
import { FOOTER_HREFS, NAV, crumbLabel, navLabel, ui } from "@/lib/i18n";
import { getLocale, getPathname, getSearchString } from "@/lib/locale";
import { mapPlaceChoices } from "@/lib/content";
import { OFFICE_ADDRESS, OFFICE_EMAIL, OFFICE_EMAIL_NOTE, STD_NOTE } from "@/lib/profile";
import { OFFICE_MAP_QUERY, SITE, localeHref } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { IconPhone, IconPin } from "./icons";
import { MapFrame } from "./map-frame";
import { SiteHeader } from "./site-header";

export function SearchFormFallback({
  locale,
  labelled = false,
  defaultValue = "",
}: {
  locale: Locale;
  labelled?: boolean;
  defaultValue?: string;
}) {
  const copy = ui(locale);
  const fieldId = labelled ? "labelled-search" : "compact-search";
  return (
    <form className="search-form page-search" action={localeHref(locale, "/search")} method="get" role="search">
      <label htmlFor={fieldId} className={labelled ? undefined : "visually-hidden"}>{copy.searchLabel}</label>
      <input id={fieldId} name="q" type="search" placeholder={copy.searchPlaceholder} defaultValue={defaultValue} autoComplete="off" />
      <button type="submit">{copy.searchButton}</button>
    </form>
  );
}

export async function Header() {
  const locale = await getLocale();
  const pathname = await getPathname();
  const search = await getSearchString();
  return <SiteHeader locale={locale} pathname={pathname} search={search} />;
}

export function Breadcrumbs({
  locale,
  items,
}: {
  locale: Locale;
  items: { href?: string; label: string }[];
}) {
  return (
    <nav className="crumbs" aria-label={locale === "en" ? "Breadcrumb" : "ब्रेडक्रंब"}>
      <ol>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          const label = crumbLabel(item.label, locale);
          return (
            <li key={`${item.label}-${index}`}>
              {index > 0 ? <span aria-hidden="true"> / </span> : null}
              {item.href && !last ? (
                <a href={localeHref(locale, item.href)}>{label}</a>
              ) : (
                <span aria-current="page">{label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function SampleBanner({ children }: { children: string }) {
  return <p className="sample-banner" role="note">{children}</p>;
}

export function SampleBadge({ locale }: { locale: Locale }) {
  return <span className="sample-badge">{ui(locale).sample}</span>;
}

export function UpdatedLine({ locale, iso }: { locale: Locale; iso: string }) {
  return (
    <p className="updated">
      {ui(locale).updated}: {formatDate(iso, locale)}
    </p>
  );
}

export function SourceStatus({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <details className="source-status">
      <summary>{locale === "en" ? "Source and status" : "स्रोत व स्थिती"}</summary>
      {children}
    </details>
  );
}

export function Related({
  locale,
  links,
}: {
  locale: Locale;
  links: { href: string; label: string }[];
}) {
  if (!links.length) return null;
  return (
    <aside className="related">
      <h2>{ui(locale).related}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={localeHref(locale, link.href)}>{link.label}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function ExternalAnchor({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function OfficePanel({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  const copy = ui(locale);
  return (
    <section className="card" aria-labelledby="office-heading">
      <h2 id="office-heading">{copy.office}</h2>
      <dl>
        <div id="address">
          <dt>{copy.address}</dt>
          <dd>{locale === "en" ? OFFICE_ADDRESS.en : OFFICE_ADDRESS.mr}</dd>
        </div>
        <div id="hours">
          <dt>{copy.hours}</dt>
          <dd>{copy.pending}. {locale === "en" ? "Office verification pending." : "कार्यालय पडताळणी बाकी."}</dd>
        </div>
        {detailed ? (
          <>
            <div id="email">
              <dt>{locale === "en" ? "Email on the letterhead" : "लेटरहेडवरील ईमेल"}</dt>
              <dd>
                {OFFICE_EMAIL}
                <br />
                {locale === "en" ? OFFICE_EMAIL_NOTE.en : OFFICE_EMAIL_NOTE.mr}
              </dd>
            </div>
            <div id="std">
              <dt>STD</dt>
              <dd>{locale === "en" ? STD_NOTE.en : STD_NOTE.mr}</dd>
            </div>
          </>
        ) : null}
      </dl>
      <div className="call-row" id="call-office">
        <IconPhone />
        <div>
          <strong>{copy.callOffice}</strong>
          <p className="meta">{copy.phoneHidden}</p>
        </div>
      </div>
      <p className="actions" id="directions">
        <ExternalAnchor className="btn" href={SITE.maps}>
          <IconPin />
          {copy.directions}
          <span className="visually-hidden"> ({copy.external})</span>
        </ExternalAnchor>
      </p>
      {detailed ? (
        <p>
          {copy.mapNote}{" "}
          {locale === "en"
            ? `The search text is ${OFFICE_MAP_QUERY}. The site uses the data-report coordinate 19.1926 N, 74.1954 E for ग्रामपंचायत कार्यालय, नळवणे.`
            : `शोधाचा मजकूर ${OFFICE_MAP_QUERY} आहे. संकेतस्थळ ग्रामपंचायत कार्यालय, नळवणे यासाठी डेटा अहवालातील १९.१९२६ उत्तर, ७४.१९५४ पूर्व वापरते.`}
        </p>
      ) : null}
      {detailed ? <MapFrame locale={locale} places={mapPlaceChoices()} /> : null}
      {detailed ? (
        <div id="grievance">
          <h3>{copy.grievance}</h3>
          <p>{copy.grievanceBody}</p>
          <p>
            {locale === "en"
              ? `Aaple Sarkar state helpline ${SITE.helpline} (24x7). This is not the Gram Panchayat phone.`
              : `आपले सरकार राज्य हेल्पलाइन ${SITE.helpline} (२४ तास). हा ग्रामपंचायतीचा दूरध्वनी नाही.`}
          </p>
        </div>
      ) : null}
      <h3>{copy.publicLinks}</h3>
      <div className="public-links">
        <ExternalAnchor href={SITE.aapleSarkar}>{copy.aaple}<span className="visually-hidden"> ({copy.external})</span></ExternalAnchor>
        <ExternalAnchor href={SITE.egram}>{copy.egram}<span className="visually-hidden"> ({copy.external})</span></ExternalAnchor>
        <ExternalAnchor href={SITE.puneZp}>{copy.puneZp}<span className="visually-hidden"> ({copy.external})</span></ExternalAnchor>
      </div>
    </section>
  );
}

export async function Footer() {
  const locale = await getLocale();
  const copy = ui(locale);
  const links = NAV.filter((item) => FOOTER_HREFS.includes(item.href as (typeof FOOTER_HREFS)[number]));
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <h2 className="footer-heading" lang="mr">{SITE.name.mr}</h2>
          <p lang="mr" className="meta">{SITE.place.mr}</p>
          <p>{copy.footerNote}</p>
          <p className="footer-status" lang={locale === "en" ? "en" : "mr"}>
            {locale === "en"
              ? "This website is not yet an official communication of Nalavane Gram Panchayat."
              : "हे संकेतस्थळ अद्याप नळवणे ग्रामपंचायतीचे अधिकृत संप्रेषण नाही."}
          </p>
          <p>
            <a href={localeHref(locale, "/contact")}>
              {locale === "en" ? "Report an error on this page" : "या पानातील चूक नोंदवा"}
            </a>
          </p>
          <UpdatedLine locale={locale} iso={SITE.lastUpdated} />
        </div>
        <nav aria-label={copy.mainNav}>
          <h2 className="footer-heading">{copy.mainNav}</h2>
          <ul className="footer-links">
            {links.map((item) => (
              <li key={item.href}>
                <a href={localeHref(locale, item.href)}>{navLabel(item, locale)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="footer-heading">{copy.publicLinks}</h2>
          <ul className="footer-links">
            <li><ExternalAnchor href={SITE.aapleSarkar}>{copy.aaple}<span className="visually-hidden"> ({copy.external})</span></ExternalAnchor></li>
            <li><ExternalAnchor href={SITE.egram}>{copy.egram}<span className="visually-hidden"> ({copy.external})</span></ExternalAnchor></li>
            <li><ExternalAnchor href={SITE.puneZp}>{copy.puneZp}<span className="visually-hidden"> ({copy.external})</span></ExternalAnchor></li>
          </ul>
          <p><a href="#top">{copy.backToTop}</a></p>
        </div>
      </div>
    </footer>
  );
}
