import { SUGGESTED_QUERIES, NAV, navLabel, ui } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { CHECKLIST } from "@/lib/profile";
import { localeHref } from "@/lib/site";
import { tx } from "@/lib/format";
import { searchContent } from "@/lib/search";
import { describeHit } from "@/lib/search";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/lib/types";
import { EmptyStateArt } from "@/components/village-art";
import { Breadcrumbs, OfficePanel, SearchFormFallback, UpdatedLine } from "./bits";
import { POST as logSearch } from "@/app/api/search-log/route";

function workStatusClassName(type: string, statusKey?: string): string | undefined {
  if (type !== "work") return undefined;
  if (statusKey !== "planned" && statusKey !== "ongoing" && statusKey !== "complete") return undefined;
  return `status-${statusKey}`;
}

export async function ContactPage() {
  const locale = await getLocale();
  const copy = ui(locale);
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs locale={locale} items={[{ href: "/", label: "मुखपृष्ठ" }, { label: "संपर्क" }]} />
        <h1>{locale === "en" ? "Contact" : "संपर्क"}</h1>
        <p>{copy.contactIntro}</p>
        <OfficePanel locale={locale} detailed />
        <section className="card band-mint">
          <h2>{locale === "en" ? "Still to verify at the office" : "कार्यालय पडताळणी बाकी"}</h2>
          <ul>
            {CHECKLIST.map((item) => (
              <li key={item.mr}>{tx(item, locale)}</li>
            ))}
          </ul>
        </section>
        <UpdatedLine locale={locale} iso="2026-12-16" />
      </div>
    </div>
  );
}

export async function SearchResults({
  q,
  types,
  status,
}: {
  q: string;
  types: string[];
  status: string;
}) {
  const locale = await getLocale();
  const copy = ui(locale);
  const results = q ? searchContent(q, locale, types, status) : [];
  if (q) {
    try {
      await logSearch(new Request("http://internal/api/search-log", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ q, resultCount: results.length }),
      }));
    } catch {
      // The results still render if the log file cannot be written.
    }
  }
  const typeOptions = [
    ["service", copy.typeService],
    ["notice", copy.typeNotice],
    ["gram-sabha", copy.typeSabha],
    ["work", copy.typeWork],
    ["document", copy.typeDocument],
    ["village", copy.typeVillage],
    ["facility", copy.typeFacility],
    ["place", copy.typePlace],
    ["contact", copy.typeContact],
    ["story", copy.typeStory],
    ["tourism", copy.typeTourism],
    ["scheme", copy.typeScheme],
  ] as const;
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs locale={locale} items={[{ href: "/", label: "मुखपृष्ठ" }, { label: "शोध निकाल" }]} />
        <h1>{copy.resultsTitle}</h1>
        <SearchFormFallback locale={locale} labelled defaultValue={q} />
        <form className="stack band-water" method="get" action={localeHref(locale, "/search")}>
          <input type="hidden" name="q" value={q} />
          <fieldset>
            <legend>{copy.filterType}</legend>
            {typeOptions.map(([value, label]) => (
              <label className="check" key={value}>
                <input type="checkbox" name="type" value={value} defaultChecked={types.includes(value)} />
                {label}
              </label>
            ))}
          </fieldset>
          <label>
            {copy.filterStatus}
            <select name="status" defaultValue={status}>
              <option value="">{copy.all}</option>
              <option value="planned">{copy.statusPlanned}</option>
              <option value="ongoing">{copy.statusOngoing}</option>
              <option value="complete">{copy.statusComplete}</option>
              <option value="archived">{copy.statusArchived}</option>
            </select>
          </label>
          <p className="actions">
            <button className="btn" type="submit">{copy.applyFilters}</button>
            <a className="btn secondary" href={localeHref(locale, q ? `/search?q=${encodeURIComponent(q)}` : "/search")}>{copy.clearFilters}</a>
          </p>
        </form>
        {!q ? <p>{copy.searchPrompt}</p> : null}
        {q && results.length === 0 ? (
          <div className="card empty-state">
            <EmptyStateArt className="empty-art" />
            <p><strong>{copy.noResults}</strong></p>
            <h2>{copy.suggested}</h2>
            <ul>
              {SUGGESTED_QUERIES.map((term) => (
                <li key={term}><a href={localeHref(locale, `/search?q=${encodeURIComponent(term)}`)}>{term}</a></li>
              ))}
            </ul>
            <h2>{copy.sections}</h2>
            <ul>
              {NAV.map((item) => (
                <li key={item.href}><a href={localeHref(locale, item.href)}>{locale === "en" ? item.en : item.mr}</a></li>
              ))}
            </ul>
          </div>
        ) : null}
        {q && results.length > 0 ? (
          <>
            <p>{results.length} {copy.resultsCount}</p>
            <div className="stack">
              {results.map((hit) => (
                <article className="card" key={`${hit.type}-${hit.id}`}>
                  <p className="sample-badge">
                    {describeHit(hit, locale)}
                    {hit.statusLabel ? (
                      <>
                        {" · "}
                        <span className={workStatusClassName(hit.type, hit.statusKey)}>{hit.statusLabel}</span>
                      </>
                    ) : null}
                  </p>
                  <h2><a href={hit.href}>{hit.title}</a></h2>
                  <p>{hit.snippet}</p>
                  <p className="meta">
                    {hit.date ? formatDate(hit.date, locale) : null}
                    {hit.fileSize ? ` · ${hit.fileSize}` : ""}
                  </p>
                  <p className="actions">
                    <a className="btn" href={hit.href}>{copy.view}</a>
                    {hit.downloadHref ? <a className="btn secondary" href={hit.downloadHref} download>{copy.download}</a> : null}
                  </p>
                </article>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export function NotFoundView({ locale }: { locale: Locale }) {
  const copy = ui(locale);
  const home = NAV.find((item) => item.href === "/");
  return (
    <div className="wrap stack band-mint">
      <section className="empty-state">
        <EmptyStateArt className="empty-art" />
        <h1>{copy.notFoundTitle}</h1>
        <p>{copy.notFoundBody}</p>
        {home ? (
          <p className="actions">
            <a className="btn" href={localeHref(locale, home.href)}>{navLabel(home, locale)}</a>
          </p>
        ) : null}
      </section>
      <SearchFormFallback locale={locale} labelled />
      <nav aria-label={copy.mainNav}>
        <ul className="plain-list">
          {NAV.map((item) => (
            <li key={item.href}><a href={localeHref(locale, item.href)}>{navLabel(item, locale)}</a></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
