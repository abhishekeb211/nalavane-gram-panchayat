import Image from "next/image";
import { activeAlert, currentNotices, mapPlaceChoices, publicDocuments, publicWorks, upcomingMeetings } from "@/lib/content";
import { formatDate, tx, withoutRepeatedPhotoCaveat } from "@/lib/format";
import { GALLERY_CELLS } from "@/lib/gallery";
import { ui, workStatusLabel } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { SITE, localeHref } from "@/lib/site";
import { PRESS_PHOTOS, STORY_FRAMES } from "@/lib/story";
import { CulturalBorder, EmptyStateArt, HomeSymbol, StatIcon, WaveSeparator } from "@/components/village-art";
import { ExternalAnchor, OfficePanel, SourceStatus } from "./bits";
import { PercolationTankAtlas } from "./civic-visuals";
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
        { id: "tanks" as const, value: "2", label: "Percolation tanks deepened (press)", source: "Morshet & Palasthika · Pudhari, 28 June 2026 (3 named in brief)" },
        { id: "irrigation" as const, value: "33", label: "Drip and sprinkler sets", source: "Press · Punya Nagari, 21 November 2026" },
        { id: "soil" as const, value: "About 1,900", label: "Trucks of silt and soil at Palasthika", source: "Press · Pudhari, 28 June 2026" },
        { id: "people" as const, value: "1,755", label: "People in Census 2011", source: "Census · Census of India, 2011" },
        { id: "crop" as const, value: "Soybean", label: "Main crop", source: "Village page · Village character" },
        { id: "pin" as const, value: "412410", label: "PIN", source: "India Post directory, ECI draft roll 2026, Maharashtra gazette" },
      ]
    : [
        { id: "tanks" as const, value: "२", label: "खोलीकरण केलेले पाझर तलाव (बातमीत)", source: "मोरशेत व पळसठिका · पुढारी, २८ जून २०२६ (गाव माहितीत ३ नोंद)" },
        { id: "irrigation" as const, value: "३३", label: "ठिबक आणि तुषार संच", source: "बातमी · पुण्यनगरी, २१ नोव्हेंबर २०२६" },
        { id: "soil" as const, value: "सुमारे १,९००", label: "पळसठिका येथे ट्रक गाळ व माती", source: "बातमी · पुढारी, २८ जून २०२६" },
        { id: "people" as const, value: "१,७५५", label: "जनगणना २०११ मधील लोक", source: "जनगणना · जनगणना २०११" },
        { id: "crop" as const, value: "सोयाबीन", label: "मुख्य पीक", source: "गाव पान · गावाची वैशिष्ट्ये" },
        { id: "pin" as const, value: "४१२४१०", label: "पिन", source: "इंडिया पोस्ट निर्देशिका, निवडणूक आयोगाची २०२६ मसुदा यादी, महाराष्ट्र राजपत्र" },
      ];
  const heritage = en
    ? [
        { id: "hamlets", value: "18", title: "Hamlets and vastis", note: "Gaothan, Navlewadi, Surkulwadi, and 15 vastis named in the supplied village brief.", href: "/village#village-brief" },
        { id: "codes", value: "185977", title: "Gram Panchayat LGD", note: "Single-village GP · Census code 555390 · PIN 412410 · Junnar, Pune.", href: "/village#about" },
        { id: "boards", value: "1915–2010", title: "Painted office boards", note: "Historical Sarpanch terms (to 2010) and Gram Sevak terms (1966–2004).", href: "/village#officials" },
        { id: "awards", value: "2", title: "Awards on page-5 form", note: "Tantamukta award and Paryavaran Santulit Samruddha Yojana (undated form note).", href: "/village#village-brief" },
      ]
    : [
        { id: "hamlets", value: "१८", title: "वाड्या व वस्त्या", note: "गावठाण, नवलेवाडी, सुरकुलवाडी आणि इतर १५ वस्त्यांची गाव माहिती नोंदीत नावे.", href: "/village#village-brief" },
        { id: "codes", value: "१८५९७७", title: "ग्रामपंचायत एलजीडी", note: "एकखंडी ग्रामपंचायत · गाव कोड ५५५३९० · पिन ४१२४१० · जुन्नर, पुणे.", href: "/village#about" },
        { id: "boards", value: "१९१५–२०१०", title: "ऐतिहासिक कार्यालय फलक", note: "सरपंच कालवधी (२०१० पर्यंत) आणि ग्रामसेवक कालावधी (१९६६–२००४).", href: "/village#officials" },
        { id: "awards", value: "२", title: "पान ५ नमुन्यातील पुरस्कार", note: "तंटामुक्त पुरस्कार व पर्यावरण संतुलित समृद्ध योजना (दिनांक नसलेला नमुना).", href: "/village#village-brief" },
      ];
  const heroChips = en
    ? [
        "18 wadis & vastis (village brief)",
        "Census 2011: 1,755 residents · 2,068 ha",
        "Rainfed kharif · Main crop: Soybean",
      ]
    : [
        "१८ वाड्या व वस्त्या (गाव माहिती नोंद)",
        "जनगणना २०११: १,७५५ लोक · २,०६८ हेक्टर",
        "खरीप कोरडवाहू · मुख्य पीक: सोयाबीन",
      ];
  const figures = stats.filter((stat) => stat.id !== "crop" && stat.id !== "pin");
  const facts = stats.filter((stat) => stat.id === "crop" || stat.id === "pin");
  const khandoba = GALLERY_CELLS.find((cell) => cell.id === "gramdaivat")?.photo;
  const tankFrame = STORY_FRAMES.find((frame) => frame.id === "glimpse-tank");
  const plantingFrame = STORY_FRAMES.find((frame) => frame.id === "glimpse-planting");
  const pressBadges: Record<string, { mr: string; en: string }> = {
    "press-photo-morshet": { mr: "पुढारी · २८ जून २०२६", en: "Pudhari · 28 Jun 2026" },
    "press-photo-palasthika": { mr: "पुढारी · २८ जून २०२६", en: "Pudhari · 28 Jun 2026" },
    "press-photo-drip": { mr: "पुण्यनगरी · २१ नोव्हें २०२६", en: "Punya Nagari · 21 Nov 2026" },
  };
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
            press: false,
            tag: en ? "Film frame · 12 Oct 2017" : "चित्रपट फ्रेम · १२ ऑक्टो २०१७",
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
      press: true,
      tag: en
        ? (pressBadges[photo.id]?.en ?? "Newspaper clipping")
        : (pressBadges[photo.id]?.mr ?? "वर्तमानपत्र नोंद"),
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
          <p className="hero-eyebrow">
            {en
              ? "Taluka Junnar · District Pune · PIN 412410 · GP LGD 185977"
              : "ता. जुन्नर · जि. पुणे · पिन ४१२४१० · ग्रा.पं. एलजीडी १८५९७७"}
          </p>
          <h1 id="home-title" lang={locale}>
            {en ? "Our Nalavane, our pride" : "आपलं नळवणे, आपला अभिमान"}
          </h1>
          <p className="lede">
            {en
              ? "On the Ane plateau, water conservation is Nalavane’s story."
              : "आणे पठारावरील नळवणेमध्ये पाणी संधारण ही गावाची कहाणी आहे."}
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
          <ul className="hero-chips" aria-label={en ? "Quick village highlights" : "गावाची संक्षिप्त ओळख"}>
            {heroChips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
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
                <span>{en ? "Birth, death, marriage, and Namuna 8 charter guidance." : "जन्म, मृत्यू, विवाह व नमुना ८ राज्य सेवा सनद मार्गदर्शन."}</span>
                <small className="service-cta">{en ? "9 service guides →" : "९ सेवा मार्गदर्शिका →"}</small>
              </span>
            </a>
            <a className="service-card" href={localeHref(locale, "/notices")}>
              <span className="service-icon symbol-lg">
                <HomeSymbol id="notices" />
              </span>
              <span className="service-copy">
                <strong>{copy.actionNotices}</strong>
                <span>{en ? "Published notices, Gram Sabha & dated regional records." : "प्रसिद्ध सूचना, ग्रामसभा आणि दिनांकित प्रादेशिक नोंदी."}</span>
                <small className="service-cta">{en ? "Open notice board →" : "सूचना फलक पाहा →"}</small>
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
                  <small className="service-cta">{en ? "Download forms →" : "नमुने पाहा →"}</small>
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
                  <small className="service-cta">{en ? "Aaple Sarkar portal ↗" : "आपले सरकार पोर्टल ↗"}</small>
                </span>
              </ExternalAnchor>
            )}
            <a className="service-card" href={localeHref(locale, "/contact#call-office")}>
              <span className="service-icon symbol-lg">
                <HomeSymbol id="office" />
              </span>
              <span className="service-copy">
                <strong>{copy.actionContact}</strong>
                <span>{en ? "Office address, PIN 412410 & route map." : "कार्यालय पत्ता, पिन ४१२४१० व नकाशा मार्ग."}</span>
                <small className="service-cta">{en ? "Address & map →" : "पत्ता व नकाशा →"}</small>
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
        <section className="heritage-section" aria-labelledby="heritage-heading">
          <CulturalBorder className="cultural-divider" />
          <div className="section-head">
            <h2 id="heritage-heading">{en ? "Nalavane at a glance" : "आपले नळवणे एका दृष्टीक्षेपात"}</h2>
            <a href={localeHref(locale, "/village")}>{en ? "Full village profile" : "पूर्ण गाव माहिती"}</a>
          </div>
          <ul className="heritage-grid">
            {heritage.map((item) => (
              <li key={item.id}>
                <a className="heritage-card" href={localeHref(locale, item.href)}>
                  <strong className="heritage-value">{item.value}</strong>
                  <span className="heritage-title">{item.title}</span>
                  <span className="heritage-note">{item.note}</span>
                </a>
              </li>
            ))}
          </ul>
          <CulturalBorder className="cultural-divider" />
        </section>
        <WaterTeaser locale={locale} />
        <PercolationTankAtlas locale={locale} compact />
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
            <LicensedFigure locale={locale} photo={khandoba} sizes="(min-width: 800px) 500px, 100vw" />
            <div className="culture-copy">
              <p className="culture-kicker">{en ? "Village heritage & faith" : "ग्रामदैवत आणि परंपरा"}</p>
              <h2 id="culture-heading">{en ? "Shri Kulsami Khanderay (Idol of Khandoba)" : "श्री कुलस्वामी खंडेराय (खंडोबाची मूर्ती)"}</h2>
              <p>
                {en
                  ? "The village page names Shri Kulsami Khanderay as the presiding deity of Nalavane, with the annual yatra on Chaitra Purnima. A newspaper report of 12 December 2026 also notes the 20th renovation anniversary programme at Champashashthi."
                  : "गाव पानावर नळवणेचे ग्रामदैवत श्री कुलस्वामी खंडेराय आणि वार्षिक यात्रा चैत्र पौर्णिमेला असल्याची नोंद आहे. १२ डिसेंबर २०२६ च्या वर्तमानपत्र बातमीत चंपाषष्ठीच्या २० व्या वर्धापनदिन कार्यक्रमाचा उल्लेख आहे."}
              </p>
              <SourceStatus locale={locale}>
                <p>
                  {en
                    ? "The photographer described this idol as Nalawane. This is a photograph of the idol, not of the temple building or the December 2026 programme. Temple-trust detail is still pending."
                    : "छायाचित्रकाराने हे नळवणे असे वर्णन केले आहे. हे मूर्तीचे छायाचित्र आहे, मंदिराच्या इमारतीचे किंवा डिसेंबर २०२६ च्या कार्यक्रमाचे नाही. देवस्थान ट्रस्टचा तपशील बाकी."}
                </p>
              </SourceStatus>
              <div className="actions">
                <a className="btn secondary" href={localeHref(locale, "/tourism#khanderay")}>
                  {en ? "Tourism" : "पर्यटन"}
                </a>
                <a className="btn secondary" href={localeHref(locale, "/tourism#temple-event")}>
                  {en ? "Champashashthi report" : "चंपाषष्ठी बातमी नोंद"}
                </a>
              </div>
            </div>
          </section>
        ) : null}
        <section aria-labelledby="home-gallery-heading">
          <div className="section-head">
            <h2 id="home-gallery-heading">
              {en ? "Pictures from the film and the newspapers" : "चित्रपट आणि वर्तमानपत्रातील चित्रे"}
            </h2>
            <a href={localeHref(locale, "/village/story")}>{en ? "All film & press records" : "सर्व चित्रपट व बातमी नोंदी"}</a>
          </div>
          <p className="section-note">
            {en
              ? "These are film and press records, not official Gram Panchayat photographs."
              : "ही चित्रपट आणि वर्तमानपत्रातील नोंदी आहेत, ग्रामपंचायतीची अधिकृत छायाचित्रे नाहीत."}
          </p>
          <div className="image-strip">
            {stripItems.map((item) => (
              <a className="archival-card" key={item.id} href={localeHref(locale, item.href)}>
                <span className="archival-tag">{item.tag}</span>
                <figure>
                  <Image
                    className={item.press ? "shot-press" : undefined}
                    src={item.src}
                    alt={tx(item.alt, locale)}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1000px) 300px, (min-width: 800px) 50vw, 100vw"
                  />
                  <figcaption>{withoutRepeatedPhotoCaveat(tx(item.caption, locale))}</figcaption>
                </figure>
                <span className="archival-cta" aria-hidden="true">
                  {en ? "Open record →" : "सविस्तर नोंद →"}
                </span>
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
