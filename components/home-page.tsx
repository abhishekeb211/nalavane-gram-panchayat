import { activeAlert, currentNotices, mapPlaceChoices, publicWorks, upcomingMeetings } from "@/lib/content";
import { formatDate, tx } from "@/lib/format";
import { GALLERY_CELLS } from "@/lib/gallery";
import { ui, workStatusLabel } from "@/lib/i18n";
import { PROFILE_BLOCKS } from "@/lib/profile";
import { getLocale } from "@/lib/locale";
import { PRESS_PHOTOS, STORY_FRAMES } from "@/lib/story";
import { localeHref } from "@/lib/site";
import { Breadcrumbs, OfficePanel } from "./bits";
import { IconBell, IconDownload, IconFile, IconPhone } from "./icons";
import { MapFrame } from "./map-frame";
import { LicensedFigure, MediaFigure } from "./media-figure";
import { PhotoGrid } from "./photo-grid";

export async function HomePage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const alert = activeAlert();
  const meeting = upcomingMeetings()[0];
  const notices = currentNotices().slice(0, 3);
  const works = publicWorks().slice(0, 3);
  const places = mapPlaceChoices();
  const tank = STORY_FRAMES.find((frame) => frame.id === "glimpse-tank");
  const palasthika = PRESS_PHOTOS.find((photo) => photo.id === "press-photo-palasthika");
  const khandoba = GALLERY_CELLS.find((cell) => cell.id === "gramdaivat")?.photo;

  return (
    <div className="page">
      <div className="wrap">
        <Breadcrumbs locale={locale} items={[{ label: "मुखपृष्ठ" }]} />
      </div>
      {alert ? (
        <section className="alert-strip" aria-label={copy.alertRegion}>
          <div className="wrap alert-inner">
            <p>
              <strong>{tx(alert.alert.headline, locale)}</strong>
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
        <section className="visual-lead" aria-labelledby="home-title">
          {tank ? (
            <MediaFigure
              src={tank.src}
              width={tank.width}
              height={tank.height}
              alt={tx(tank.alt, locale)}
              caption={tx(tank.caption, locale)}
              sizes="(min-width: 800px) 60vw, 100vw"
              preload
            />
          ) : null}
          <div className="hero-copy">
            <h1 id="home-title" lang="mr">नळवणे ग्रामपंचायत</h1>
            <p className="lede">{copy.tagline}</p>
            <p>
              {locale === "en"
                ? "The Ane plateau is described as drought-prone. This picture is a frame from a film. The water story is in that film and in the newspaper records."
                : "आणे पठार दुष्काळी भागात गणले जाते. हे चित्र एका चित्रपटातील फ्रेम आहे. पाणी कहाणी त्या चित्रपटात आणि वर्तमानपत्र नोंदीत आहे."}
            </p>
            <p className="actions">
              <a className="btn" href={localeHref(locale, "/village/story")}>
                {locale === "en" ? "Water story" : "पाणी कहाणी"}
              </a>
              <a className="btn secondary" href={localeHref(locale, "/tourism")}>
                {locale === "en" ? "Tourism" : "पर्यटन"}
              </a>
            </p>
          </div>
        </section>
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
        <section className="band two" aria-label={locale === "en" ? "Village character and water work" : "गावाचे वैशिष्ट्य आणि पाणी काम"}>
          {khandoba ? (
            <article className="band-card">
              <h2>{locale === "en" ? "Village deity, Khandoba" : "ग्रामदैवत खंडोबा"}</h2>
              <LicensedFigure locale={locale} photo={khandoba} sizes="(min-width: 800px) 40vw, 100vw" />
              <p>
                {locale === "en"
                  ? "The village page records Shri Kulsami Khanderay as the village deity, with the yatra on Chaitra Purnima."
                  : "गाव पान श्री कुलस्वामी खंडेराय हे ग्रामदैवत नोंदवते. यात्रा चैत्र पौर्णिमेला असते."}
              </p>
              <p className="actions">
                <a className="btn secondary" href={localeHref(locale, "/tourism#khanderay")}>
                  {locale === "en" ? "Tourism" : "पर्यटन"}
                </a>
              </p>
            </article>
          ) : null}
          {palasthika ? (
            <article className="band-card">
              <h2>{locale === "en" ? "Palasthika percolation tank" : "पळसठिका पाझर तलाव"}</h2>
              <MediaFigure
                src={palasthika.src}
                width={palasthika.width}
                height={palasthika.height}
                alt={tx(palasthika.alt, locale)}
                caption={tx(palasthika.caption, locale)}
                sizes="(min-width: 800px) 40vw, 100vw"
              />
              <p>
                {locale === "en"
                  ? "Pudhari, 28 June 2026, reports the Morshet and Palasthika tanks. That report is not a Gram Panchayat resolution."
                  : "पुढारी, २८ जून २०२६, मोरशेत आणि पळसठिका तलाव नोंदवते. ती बातमी ग्रामपंचायत ठराव नाही."}
              </p>
              <p className="actions">
                <a className="btn secondary" href={localeHref(locale, "/village/story#press-palasthika")}>
                  {locale === "en" ? "Water story" : "पाणी कहाणी"}
                </a>
              </p>
            </article>
          ) : null}
        </section>
        <section aria-labelledby="home-gallery-heading">
          <h2 id="home-gallery-heading">{copy.gallery}</h2>
          <PhotoGrid locale={locale} />
        </section>
        <div className="two-col">
          <section className="card" aria-labelledby="sabha-heading">
            <h2 id="sabha-heading">{copy.nextSabha}</h2>
            {meeting ? (
              <>
                <h3>{tx(meeting.title, locale)}</h3>
                <p>{copy.meetingDate}: {formatDate(meeting.meetingDate, locale)}</p>
                <p>
                  {copy.time}: {meeting.timeIsSample ? copy.pending : (locale === "en" && meeting.timeEn ? meeting.timeEn : meeting.time)}
                </p>
                <p>
                  {copy.venue}: {meeting.venueIsSample ? copy.pending : tx(meeting.venue, locale)}
                </p>
                {meeting.agenda.length ? (
                  <>
                    <h3>{copy.agenda}</h3>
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
          {works.length ? (
            <div className="card-grid three">
              {works.map((work) => (
                <article className="card" key={work.id}>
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
          ) : (
            <p className="pending-note">{copy.noWorks}</p>
          )}
        </section>
        <section className="card" aria-labelledby="special-heading">
          <h2 id="special-heading">{copy.specialitiesTitle}</h2>
          <p>{tx(PROFILE_BLOCKS.find((block) => block.id === "specialities")!.body, locale)}</p>
          <p className="actions"><a href={localeHref(locale, "/village#specialities")}>{copy.view}</a></p>
        </section>
        <MapFrame locale={locale} places={places} />
        <OfficePanel locale={locale} />
      </div>
    </div>
  );
}
