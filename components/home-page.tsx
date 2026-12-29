import Image from "next/image";
import { activeAlert, currentNotices, mapPlaceChoices, publicDocuments, publicWorks, upcomingMeetings } from "@/lib/content";
import { formatDate, tx, withoutRepeatedPhotoCaveat } from "@/lib/format";
import { GALLERY_CELLS } from "@/lib/gallery";
import { ui, workStatusLabel } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { SITE, localeHref } from "@/lib/site";
import { PRESS_PHOTOS, STORY_FRAMES } from "@/lib/story";
import { EmptyStateArt, HomeSymbol, StatIcon, WaveSeparator } from "@/components/village-art";
import { ExternalAnchor, OfficePanel, SourceStatus } from "./bits";
import { MapFrame } from "./map-frame";
import { LicensedFigure } from "./media-figure";
import { WaterTeaser } from "./water-journey";

function EmptyNote({
  children,
  kind,
}: {
  children: string;
  kind: "sabha" | "notice" | "work" | "generic";
}) {
  return (
    <div className="pending-note empty-state">
      <EmptyStateArt kind={kind} />
      <p>{children}</p>
    </div>
  );
}

export async function HomePage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const alert = activeAlert();
  const meeting = upcomingMeetings()[0];
  const notices = currentNotices().slice(0, 3);
  const works = publicWorks().slice(0, 3);
  const places = mapPlaceChoices();
  const publishedForms = publicDocuments().filter((document) => document.category === "form");
  const hasPublishedForm = publishedForms.length > 0;
  const en = locale === "en";
  const stats = en
    ? [
        { id: "tanks" as const, value: "2", label: "Percolation tanks", source: "Press · Pudhari, 28 June 2026" },
        { id: "irrigation" as const, value: "33", label: "Drip and sprinkler sets", source: "Press · Punya Nagari, 21 November 2026" },
        { id: "soil" as const, value: "About 1,900", label: "Trucks of silt and soil at Palasthika", source: "Press · Pudhari, 28 June 2026" },
        { id: "people" as const, value: "1,755", label: "People in Census 2011", source: "Census · Census of India, 2011" },
        { id: "crop" as const, value: "Soybean", label: "Main crop", source: "Village page · Village character" },
        { id: "pin" as const, value: "412410", label: "PIN", source: "India Post directory, ECI draft roll 2026, Maharashtra gazette" },
      ]
    : [
        { id: "tanks" as const, value: "२", label: "पाझर तलाव", source: "बातमी · पुढारी, २८ जून २०२६" },
        { id: "irrigation" as const, value: "३३", label: "ठिबक आणि तुषार संच", source: "बातमी · पुण्यनगरी, २१ नोव्हेंबर २०२६" },
        { id: "soil" as const, value: "सुमारे १,९००", label: "पळसठिका येथे ट्रक गाळ व माती", source: "बातमी · पुढारी, २८ जून २०२६" },
        { id: "people" as const, value: "१,७५५", label: "जनगणना २०११ मधील लोक", source: "जनगणना · जनगणना २०११" },
        { id: "crop" as const, value: "सोयाबीन", label: "मुख्य पीक", source: "गाव पान · गावाची वैशिष्ट्ये" },
        { id: "pin" as const, value: "४१२४१०", label: "पिन", source: "इंडिया पोस्ट निर्देशिका, निवडणूक आयोगाची २०२६ मसुदा यादी, महाराष्ट्र राजपत्र" },
      ];
  const figures = stats.filter((stat) => stat.id !== "crop" && stat.id !== "pin");
  const facts = stats.filter((stat) => stat.id === "crop" || stat.id === "pin");
  const khandoba = GALLERY_CELLS.find((cell) => cell.id === "gramdaivat")?.photo;
  const tankFrame = STORY_FRAMES.find((frame) => frame.id === "glimpse-tank");
  const plantingFrame = STORY_FRAMES.find((frame) => frame.id === "glimpse-planting");
  const stripItems = [
    ...(plantingFrame
      ? [
          {
            id: plantingFrame.id,
            href: "/village/story#film-jalyukta",
            src: plantingFrame.src,
            width: plantingFrame.width,
            height: plantingFrame.height,
            alt: plantingFrame.alt,
            caption: plantingFrame.caption,
          },
        ]
      : []),
    ...PRESS_PHOTOS.map((photo) => ({
      id: photo.id,
      href: `/village/story#${photo.cardId}`,
      src: photo.src,
      width: photo.width,
      height: photo.height,
      alt: photo.alt,
      caption: photo.caption,
    })),
  ];

  return (
    <div className="page">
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
      <section className="hero-photo" aria-labelledby="home-title">
        {tankFrame ? (
          <Image
            className="hero-photo-img"
            src={tankFrame.src}
            alt={tx(tankFrame.alt, locale)}
            fill
            sizes="100vw"
            preload
            fetchPriority="high"
          />
        ) : null}
        <div className="hero-photo-inner">
          <h1 id="home-title" lang={locale}>
            {en ? "Our Nalavane, our pride" : "आपलं नळवणे, आपला अभिमान"}
          </h1>
          <p className="lede">
            {en
              ? "On the Ane plateau, water conservation is Nalavane’s story."
              : "आणे पठारावरील नळवणेमध्ये पाणी संधारण ही गावाची कहाणी आहे."}
          </p>
          <p>
            {tx(SITE.place, locale)}, {en ? "Maharashtra" : "महाराष्ट्र"}
          </p>
          <div className="hero-actions">
            <a className="btn" href={localeHref(locale, "/services")}>
              {en ? "View citizen services" : "नागरिक सेवा पाहा"}
            </a>
            <a className="btn secondary" href={localeHref(locale, "/village")}>
              {en ? "Know the village" : "आपले गाव जाणून घ्या"}
            </a>
            <a className="btn secondary" href={localeHref(locale, "/notices")}>
              {en ? "New notices" : "नवीन सूचना"}
            </a>
          </div>
        </div>
        {tankFrame ? <p className="hero-credit">{tx(tankFrame.caption, locale)}</p> : null}
      </section>
      <div className="wrap stack">
        <div className="home-services">
          <nav className="service-grid" aria-label={en ? "Citizen services" : "नागरिक सेवा"}>
            <a className="service-card" href={localeHref(locale, "/services")}>
              <span className="service-icon symbol-lg">
                <HomeSymbol id="certificates" />
              </span>
              <span className="service-copy">
                <strong>{copy.actionCertificate}</strong>
                <span>{en ? "Birth, death, marriage, and other certificates." : "जन्म, मृत्यू, विवाह आणि इतर दाखले."}</span>
              </span>
            </a>
            <a className="service-card" href={localeHref(locale, "/notices")}>
              <span className="service-icon symbol-lg">
                <HomeSymbol id="notices" />
              </span>
              <span className="service-copy">
                <strong>{copy.actionNotices}</strong>
                <span>{en ? "Published notices." : "प्रसिद्ध सूचना."}</span>
              </span>
            </a>
            {hasPublishedForm ? (
              <a className="service-card" href={localeHref(locale, "/documents?category=form")}>
                <span className="service-icon symbol-lg">
                  <HomeSymbol id="portal" />
                </span>
                <span className="service-copy">
                  <strong>{copy.actionDownload}</strong>
                  <span>{en ? "Application forms." : "अर्जाचे नमुने."}</span>
                </span>
              </a>
            ) : (
              <ExternalAnchor className="service-card" href={SITE.portal}>
                <span className="service-icon symbol-lg">
                  <HomeSymbol id="portal" />
                </span>
                <span className="service-copy">
                  <strong>{en ? "Official applications" : "अधिकृत अर्ज"}</strong>
                  <span>
                    {en
                      ? "Official applications are on the state portal."
                      : "अधिकृत अर्ज राज्य पोर्टलवर आहेत."}
                    <span className="visually-hidden"> ({copy.external})</span>
                  </span>
                </span>
              </ExternalAnchor>
            )}
            <a className="service-card" href={localeHref(locale, "/contact#call-office")}>
              <span className="service-icon symbol-lg">
                <HomeSymbol id="office" />
              </span>
              <span className="service-copy">
                <strong>{copy.actionContact}</strong>
                <span>{en ? "Office address." : "कार्यालयाचा पत्ता."}</span>
              </span>
            </a>
          </nav>
        </div>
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
              <EmptyNote kind="sabha">{copy.noMeeting}</EmptyNote>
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
              <EmptyNote kind="notice">{copy.noCurrentNotices}</EmptyNote>
            )}
          </section>
        </div>
        <section aria-label={en ? "Sourced figures" : "स्रोत असलेले आकडे"}>
          <ul className="stat-grid">
            {figures.map((stat) => (
              <li className="stat-card" key={stat.id}>
                <StatIcon id={stat.id} />
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
                <p className="stat-source">{stat.source}</p>
              </li>
            ))}
          </ul>
          <p className="fact-line">
            {facts.map((fact, index) => (
              <span key={fact.id}>
                {index > 0 ? " · " : null}
                {fact.label}: {fact.value}. {fact.source}
              </span>
            ))}
          </p>
        </section>
        <WaterTeaser locale={locale} />
        <WaveSeparator className="wave-separator" />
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
                  <p>
                    <span className={`status-${work.workStatus}`}>
                      {work.displayStatus ? tx(work.displayStatus, locale) : workStatusLabel(work.workStatus, locale)}
                    </span>
                  </p>
                  <p className="meta">{copy.lastUpdate}: {formatDate(work.updatedAt, locale)}</p>
                  <p className="actions">
                    <a className="btn" href={localeHref(locale, `/works/${work.id}`)}>{copy.view}</a>
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyNote kind="work">{copy.noWorks}</EmptyNote>
          )}
        </section>
        {khandoba ? (
          <section className="culture-strip" aria-labelledby="culture-heading">
            <LicensedFigure locale={locale} photo={khandoba} sizes="(min-width: 800px) 40vw, 100vw" />
            <div>
              <h2 id="culture-heading">{en ? "Idol of Khandoba" : "खंडोबाची मूर्ती"}</h2>
              <SourceStatus locale={locale}>
                <p>
                  {en
                    ? "The photographer called this Nalawane. The village page names the deity Shri Kulsami Khanderay, with the yatra on Chaitra Purnima. This is the idol, not a photograph of the temple building."
                    : "छायाचित्रकाराने हे नळवणे असे वर्णन केले आहे. गाव पान देवतेचे नाव श्री कुलस्वामी खंडेराय नोंदवते. यात्रा चैत्र पौर्णिमेला असते. हे मूर्तीचे छायाचित्र आहे, मंदिराच्या इमारतीचे नाही."}
                </p>
              </SourceStatus>
              <p className="actions">
                <a className="btn secondary" href={localeHref(locale, "/tourism#khanderay")}>
                  {en ? "Tourism" : "पर्यटन"}
                </a>
              </p>
            </div>
          </section>
        ) : null}
        <section aria-labelledby="home-gallery-heading">
          <h2 id="home-gallery-heading">
            {en ? "Pictures from the film and the newspapers" : "चित्रपट आणि वर्तमानपत्रातील चित्रे"}
          </h2>
          <p>
            {en
              ? "These are film and press records, not official Gram Panchayat photographs."
              : "ही चित्रपट आणि वर्तमानपत्रातील नोंदी आहेत, ग्रामपंचायतीची अधिकृत छायाचित्रे नाहीत."}
          </p>
          <div className="image-strip">
            {stripItems.map((item) => (
              <a key={item.id} href={localeHref(locale, item.href)}>
                <figure>
                  <Image
                    src={item.src}
                    alt={tx(item.alt, locale)}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 800px) 25vw, 100vw"
                  />
                  <figcaption>{withoutRepeatedPhotoCaveat(tx(item.caption, locale))}</figcaption>
                </figure>
              </a>
            ))}
          </div>
        </section>
        <MapFrame locale={locale} places={places} />
        <OfficePanel locale={locale} />
      </div>
    </div>
  );
}
