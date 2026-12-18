import type { Metadata } from "next";
import { Breadcrumbs, UpdatedLine } from "@/components/bits";
import { archivedNotices, isOldNotice } from "@/lib/content";
import { formatDate, tx } from "@/lib/format";
import { ui } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { isPublicNotice } from "@/lib/public-route";
import { localeHref } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Older notices",
      description: "Archive of older notices from Nalavane Gram Panchayat, Junnar, Pune, including published records past their end date.",
    };
  }
  return {
    title: "जुनी सूचना संग्रह",
    description: "नळवणे ग्रामपंचायत, जुन्नर, पुणे यांच्या जुन्या सूचनांचा संग्रह. मुदत संपलेल्या प्रसिद्ध नोंदी येथे आहेत.",
  };
}

export default async function Page() {
  const locale = await getLocale();
  const copy = ui(locale);
  const notices = archivedNotices().filter(
    (notice) => isPublicNotice(notice) && (notice.status === "archived" || isOldNotice(notice)),
  );
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs
          locale={locale}
          items={[
            { href: "/", label: "मुखपृष्ठ" },
            { href: "/notices", label: "सूचना व ग्रामसभा" },
            { label: "जुनी सूचना संग्रह" },
          ]}
        />
        <h1>{copy.archiveTitle}</h1>
        {notices.length ? (
          <div className="card-grid">
            {notices.map((notice) => (
              <article className="card" key={notice.id}>
                <h3>{tx(notice.title, locale)}</h3>
                <p className="meta">{copy.publicationDate}: {formatDate(notice.publishedOn, locale)}</p>
                <p>{tx(notice.summary, locale)}</p>
                <p className="actions">
                  <a className="btn" href={localeHref(locale, `/notices/${notice.id}`)}>{copy.view}</a>
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="pending-note">{copy.noCurrentNotices}</p>
        )}
        <UpdatedLine locale={locale} iso="2026-12-16" />
      </div>
    </div>
  );
}
