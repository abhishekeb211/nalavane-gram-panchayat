import Image from "next/image";
import { activeAlert, currentNotices, mapPlaceChoices, publicWorks, upcomingMeetings, villagePhotoExists } from "@/lib/content";
import { formatDate, tx } from "@/lib/format";
import { ui, workStatusLabel } from "@/lib/i18n";
import { PROFILE_BLOCKS } from "@/lib/profile";
import { getLocale } from "@/lib/locale";
import { localeHref } from "@/lib/site";
import { Breadcrumbs, OfficePanel, SampleBadge } from "./bits";
import { MapFrame } from "./map-frame";
import { PhotoGrid } from "./photo-grid";
import { IconBell, IconDownload, IconFile, IconPhone } from "./icons";

export async function HomePage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const alert = activeAlert();
  const meeting = upcomingMeetings()[0];
  const notices = currentNotices().slice(0, 3);
  const works = publicWorks().slice(0, 3);
  const photo = villagePhotoExists();
  const places = mapPlaceChoices();

  return (
    <div className="page">
      <div className="wrap">
        <Breadcrumbs locale={locale} items={[{ label: "मुखपृष्ठ" }]} />
      </div>
      {alert ? (
        <section className="alert-strip" aria-label={copy.alertRegion}>
          <div className="wrap alert-inner">
            <p>
              <SampleBadge locale={locale} /> <strong>{tx(alert.alert.headline, locale)}</strong>
            </p>
            <p>
              {copy.affectedArea}: {tx(alert.alert.area, locale)} · {formatDate(alert.alert.date, locale)}
            </p>
            {alert.notice ? (
              <a href={localeHref(locale, `/notices/${alert.notice.id}`)}>{copy.alertFull}</a>
            ) : null}
          </div>
        </section>
      ) : null}
      <div className="wrap stack">
        <div className="home-hero">
          <div className="hero-copy">
            <h1 lang="mr">नळवणे ग्रामपंचायत</h1>
            <p className="lede">{copy.tagline}</p>
          </div>
          {photo ? (
            <div className="photo-frame">
              <Image src="/images/nalavane.jpg" alt={locale === "en" ? "Nalavane" : "नळवणे"} width={800} height={450} />
            </div>
          ) : (
            <MapFrame locale={locale} places={places} />
          )}
          <div className="quick">
            <a href={localeHref(locale, "/services/birth-certificate")}>
              <IconFile />
              {copy.actionCertificate}
            </a>
            <a href={localeHref(locale, "/notices")}>
              <IconBell />
              {copy.actionNotices}
            </a>
            <a href={localeHref(locale, "/documents?category=form")}>
              <IconDownload />
              {copy.actionDownload}
            </a>
            <a href={localeHref(locale, "/contact#call-office")}>
              <IconPhone />
              {copy.actionContact}
            </a>
          </div>
        </div>
        <section aria-labelledby="home-gallery-heading">
          <h2 id="home-gallery-heading">{copy.gallery}</h2>
          <PhotoGrid locale={locale} />
        </section>
        <div className="two-col">
          <section className="card" aria-labelledby="sabha-heading">
            <h2 id="sabha-heading">{copy.nextSabha}</h2>
            {meeting ? (
              <>
                <p><SampleBadge locale={locale} /></p>
                <h3>{tx(meeting.title, locale)}</h3>
                <p>{copy.meetingDate}: {formatDate(meeting.meetingDate, locale)}</p>
                <p>
                  {copy.time}: {locale === "en" && meeting.timeEn ? meeting.timeEn : meeting.time}
                  {meeting.timeIsSample ? <> <SampleBadge locale={locale} /></> : null}
                </p>
                <p>
                  {copy.venue}: {tx(meeting.venue, locale)}
                  {meeting.venueIsSample ? <> <SampleBadge locale={locale} /></> : null}
                </p>
                {meeting.agenda.length ? (
                  <>
                    <h3>{copy.agendaSample}</h3>
                    <ul className="plain-list">
                      {meeting.agenda.map((item) => (
                        <li key={item.mr}>{tx(item, locale)}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
                <p className="actions">
                  <a className="btn" href={localeHref(locale, `/notices/${meeting.id}`)}>{copy.viewMeeting}</a>
                </p>
              </>
            ) : (
              <p className="pending-note">{copy.noMeeting}</p>
            )}
          </section>
          <section className="card" aria-labelledby="latest-heading">
            <h2 id="latest-heading">{copy.latestNotices}</h2>
            {notices.length ? (
              <div className="stack">
                {notices.map((notice) => (
                  <article key={notice.id}>
                    {notice.sample ? <p><SampleBadge locale={locale} /></p> : null}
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
          </section>
        </div>
        <section aria-labelledby="works-heading">
          <div className="section-head">
            <h2 id="works-heading">{copy.worksHeading}</h2>
            <a href={localeHref(locale, "/works")}>{copy.viewAllWorks}</a>
          </div>
          <div className="card-grid three">
            {works.map((work) => (
              <article className="card" key={work.id}>
                {work.sample ? <p><SampleBadge locale={locale} /></p> : null}
                <h3>{tx(work.title, locale)}</h3>
                <p>{copy.location}: {tx(work.location, locale)}</p>
                <p>{work.displayStatus ? tx(work.displayStatus, locale) : workStatusLabel(work.workStatus, locale)}</p>
                <p className="meta">{copy.lastUpdate}: {formatDate(work.updatedAt, locale)}</p>
                <p className="actions">
                  <a className="btn" href={localeHref(locale, `/works/${work.id}`)}>{copy.view}</a>
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className="card" aria-labelledby="special-heading">
          <h2 id="special-heading">{copy.specialitiesTitle}</h2>
          <p>{tx(PROFILE_BLOCKS.find((block) => block.id === "specialities")!.body, locale)}</p>
          <p className="actions"><a href={localeHref(locale, "/village#specialities")}>{copy.view}</a></p>
        </section>
        {photo ? <MapFrame locale={locale} places={places} /> : null}
        <OfficePanel locale={locale} />
      </div>
    </div>
  );
}
