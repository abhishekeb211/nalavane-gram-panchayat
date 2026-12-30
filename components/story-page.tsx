import { formatDate, paragraphs, tx, withoutRepeatedPhotoCaveat } from "@/lib/format";
import { ui } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { PRESS_NOTE, PRESS_PHOTOS, STORY_CARDS, STORY_FRAMES, type StoryCard } from "@/lib/story";
import { localeHref } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { Breadcrumbs, ExternalAnchor, UpdatedLine } from "./bits";
import { MediaFigure } from "./media-figure";
import { BRIEF_SOURCE, BRIEF_WATER } from "@/lib/village-brief";
import { WaterJourney } from "./water-journey";

const CARD_FACTS: Record<string, { mr: string[]; en: string[] }> = {
  "film-jalyukta": {
    mr: ["कालावधी १९:५७", "१२ ऑक्टोबर २०१७", "युट्यूब चित्रपट"],
    en: ["Duration 19:57", "12 Oct 2017", "YouTube film"],
  },
  "film-lokmat": {
    mr: ["कालावधी १:०५", "१७ जानेवारी २०१८", "पुरस्कार कार्यक्रम नोंद"],
    en: ["Duration 1:05", "17 Jan 2018", "Award event film"],
  },
  "press-morshet": {
    mr: ["~८.५ एकर क्षेत्र", "सरासरी ~८ फूट खोलीकरण", "सांडवा +२ फूट दुरुस्त"],
    en: ["~8.5 acres area", "Avg ~8 ft deepening", "Waste weir +2 ft"],
  },
  "press-palasthika": {
    mr: ["~५ फूट खोलीकरण", "~१,९०० ट्रक गाळ व माती", "~२.२५ कोटी लि. अतिरिक्त क्षमता"],
    en: ["~5 ft deepening", "~1,900 trucks silt & soil", "~2.25 crore L added"],
  },
  "press-drip": {
    mr: ["३३ शेतकरी (बातमीतील आकडा)", "ठिबक व तुषार संच", "पुण्यनगरी नोंद"],
    en: ["33 farmers (paper figure)", "Drip & sprinkler sets", "Punya Nagari report"],
  },
};

function RecordCard({ card, locale }: { card: StoryCard; locale: Locale }) {
  const en = locale === "en";
  const facts = CARD_FACTS[card.id]?.[locale] ?? [];
  return (
    <article className="card story-record-card" id={card.id}>
      <div className="story-record-head">
        <span className="charter-kicker">
          {card.embedUrl
            ? (en ? "Video record" : "व्हिडिओ नोंद")
            : (en ? "Newspaper clipping" : "वर्तमानपत्र कात्रण")}
        </span>
        {card.date ? <span className="meta">{formatDate(card.date, locale)}</span> : null}
      </div>
      <h2>{tx(card.title, locale)}</h2>
      {facts.length ? (
        <div className="charter-chips" aria-label={en ? "Figures printed in this record" : "या नोंदीतील प्रमुख आकडे"}>
          {facts.map((fact) => (
            <span key={fact} className="charter-chip">
              <strong>{fact}</strong>
            </span>
          ))}
        </div>
      ) : null}
      {PRESS_PHOTOS.filter((photo) => photo.cardId === card.id).map((photo) => (
        <MediaFigure
          key={photo.id}
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={tx(photo.alt, locale)}
          caption={withoutRepeatedPhotoCaveat(tx(photo.caption, locale))}
          sizes="(min-width: 800px) 720px, 100vw"
          cutout
        />
      ))}
      {card.embedUrl ? (
        <figure className="story-frame">
          <iframe
            src={card.embedUrl}
            title={tx(card.title, locale)}
            width={640}
            height={360}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </figure>
      ) : null}
      {paragraphs(tx(card.body, locale)).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p className="meta">
        {en ? "Source" : "स्रोत"}: {tx(card.source, locale)}
        {card.date ? ` · ${formatDate(card.date, locale)}` : ""}
      </p>
      {card.watchUrl ? (
        <p className="actions">
          <ExternalAnchor className="btn secondary" href={card.watchUrl}>
            {en ? "Open on YouTube ↗" : "युट्यूबवर उघडा ↗"}
          </ExternalAnchor>
        </p>
      ) : null}
      {card.id === "press-drip" ? (
        <p>
          <a href={localeHref(locale, "/services/schemes")}>
            {en ? "Government schemes →" : "शासकीय योजना →"}
          </a>
        </p>
      ) : null}
    </article>
  );
}

export async function StoryPage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const en = locale === "en";
  const films = STORY_CARDS.filter((card) => card.embedUrl);
  const reports = STORY_CARDS.filter((card) => !card.embedUrl);
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs
          locale={locale}
          items={[
            { href: "/", label: "मुखपृष्ठ" },
            { href: "/village", label: "गाव व पंचायत" },
            { label: "पाणी कहाणी" },
          ]}
        />
        <h1>{en ? "Village water story" : "गावाची पाणी कहाणी"}</h1>
        <p className="lede">
          {en
            ? "The village page already records the Ane plateau as drought-prone. The films and newspapers below tell a water story for Nalavane Gram Panchayat, Junnar, Pune. Each card is a press or video record, not a Gram Panchayat resolution. A newspaper figure stays with that paper."
            : "गाव पान आणे पठार दुष्काळी भागात गणले जात असल्याचे आधीच नोंदवते. खालील चित्रपट आणि वर्तमानपत्रे नळवणे ग्रामपंचायत, जुन्नर, पुणे येथील पाणी कहाणी सांगतात. प्रत्येक कार्ड बातमी किंवा व्हिडिओ नोंद आहे, ग्रामपंचायत ठराव नाही. वर्तमानपत्राचा आकडा त्या पत्राचा राहतो."}
        </p>
        <WaterJourney locale={locale} />
        <section className="card" id="brief-tanks">
          <h2>{tx(BRIEF_WATER.title, locale)}</h2>
          <p>{tx(BRIEF_WATER.body, locale)}</p>
          <p className="meta">{en ? "Source" : "स्रोत"}: {tx(BRIEF_SOURCE, locale)}</p>
        </section>
        <section className="stack" aria-labelledby="story-timeline">
          <div className="section-head">
            <h2 id="story-timeline">{en ? "Recorded dates" : "नोंदलेल्या तारखा"}</h2>
            <a href={localeHref(locale, "/tourism")}>{en ? "Tourism →" : "पर्यटन →"}</a>
          </div>
          <ol className="visual-timeline">
            <li className="timeline-node">
              <span className="timeline-date">{en ? "12 Oct 2017" : "१२ ऑक्टो २०१७"}</span>
              <div className="timeline-body">
                <span className="facility-tag">{en ? "Film" : "चित्रपट"}</span>
                <a href={localeHref(locale, "/village/story#film-jalyukta")}>
                  {en
                    ? "Dushkalgrasta Nalawane te Jalyukta Nalawane — the water film (19:57)."
                    : "दुष्काळग्रस्त नळवणे ते जलयुक्त नळवणे — पाणी चित्रपट (१९:५७)."}
                </a>
              </div>
            </li>
            <li className="timeline-node">
              <span className="timeline-date">{en ? "17 Jan 2018" : "१७ जाने २०१८"}</span>
              <div className="timeline-body">
                <span className="facility-tag">{en ? "Award film" : "पुरस्कार चित्रपट"}</span>
                <a href={localeHref(locale, "/village/story#film-lokmat")}>
                  {en
                    ? "Lokmat Sarpanch of the Year stage clip (1:05)."
                    : "लोकमत सरपंच ऑफ द इयर मंचावरील क्लिप (१:०५)."}
                </a>
              </div>
            </li>
            <li className="timeline-node">
              <span className="timeline-date">{en ? "28 Jun 2026" : "२८ जून २०२६"}</span>
              <div className="timeline-body">
                <span className="facility-tag">{en ? "Pudhari press" : "पुढारी बातमी"}</span>
                <span>
                  <a href={localeHref(locale, "/village/story#press-morshet")}>
                    {en ? "Morshet percolation tank" : "मोरशेत पाझर तलाव"}
                  </a>
                  {en ? " and " : " आणि "}
                  <a href={localeHref(locale, "/village/story#press-palasthika")}>
                    {en ? "Palasthika tank" : "पळसठिका तलाव"}
                  </a>
                  {en ? " deepening articles." : " खोलीकरण बातम्या."}
                </span>
              </div>
            </li>
            <li className="timeline-node">
              <span className="timeline-date">{en ? "21 Nov 2026" : "२१ नोव्हें २०२६"}</span>
              <div className="timeline-body">
                <span className="facility-tag">{en ? "Punya Nagari" : "पुण्यनगरी"}</span>
                <a href={localeHref(locale, "/village/story#press-drip")}>
                  {en
                    ? "Drip and sprinkler sets report (33 farmers named in paper)."
                    : "ठिबक आणि तुषार संच वाटप बातमी (पत्रात ३३ शेतकरी उल्लेख)."}
                </a>
              </div>
            </li>
            <li className="timeline-node is-cultural">
              <span className="timeline-date">{en ? "12 Dec 2026" : "१२ डिसें २०२६"}</span>
              <div className="timeline-body">
                <span className="facility-tag is-warm">{en ? "Cultural event" : "मंदिर कार्यक्रम"}</span>
                <a href={localeHref(locale, "/tourism#temple-event")}>
                  {en
                    ? "Champashashthi religious programme report (not a water work)."
                    : "चंपाषष्ठी धार्मिक कार्यक्रम बातमी (हे पाण्याचे काम नाही)."}
                </a>
              </div>
            </li>
          </ol>
        </section>
        <section className="stack" aria-labelledby="story-films">
          <h2 id="story-films">{en ? "Films" : "चित्रपट"}</h2>
          <p className="section-note">
            {tx(PRESS_NOTE, locale)} {copy.noteAppliesEveryCard}
          </p>
          {films.map((card) => (
            <RecordCard key={card.id} card={card} locale={locale} />
          ))}
        </section>
        <section className="stack" aria-labelledby="story-frames-water">
          <h2 id="story-frames-water">{en ? "Frames from the water film" : "पाणी चित्रपटाचे फ्रेम"}</h2>
          <p className="section-note">
            {en
              ? "The tank and the students planting a sapling are from Dushkalgrasta Nalawane te Jalyukta Nalawane, 12 October 2017. These are film records, not official Gram Panchayat photographs."
              : "तलाव आणि रोप लावणाऱ्या विद्यार्थीनी चित्रपट दुष्काळग्रस्त नळवणे ते जलयुक्त नळवणे, १२ ऑक्टोबर २०१७ मधील आहेत. ही चित्रपट नोंद आहे, ग्रामपंचायतीची अधिकृत छायाचित्रे नाहीत."}
          </p>
          <ul className="essay-grid">
            {STORY_FRAMES.filter((frame) => frame.id === "glimpse-tank" || frame.id === "glimpse-planting").map((frame) => (
              <li key={frame.id}>
                <MediaFigure
                  src={frame.src}
                  width={frame.width}
                  height={frame.height}
                  alt={tx(frame.alt, locale)}
                  caption={withoutRepeatedPhotoCaveat(tx(frame.caption, locale))}
                  sizes={frame.id === "glimpse-tank" ? "(min-width: 800px) 960px, 100vw" : "(min-width: 800px) 50vw, 100vw"}
                />
              </li>
            ))}
          </ul>
        </section>
        <section className="stack" aria-labelledby="story-frames-award">
          <h2 id="story-frames-award">{en ? "Frames from the award film" : "पुरस्कार चित्रपटाचे फ्रेम"}</h2>
          <p>
            {en
              ? "The stage pictures are from Lokmat Sarpanch of the Year, 17 January 2018. They are not photographs of the tank work."
              : "मंचाची चित्रे लोकमत सरपंच ऑफ द इयर, १७ जानेवारी २०१८ मधील आहेत. ती तलावाच्या कामाची छायाचित्रे नाहीत."}
          </p>
          <p className="section-note">
            {en
              ? "This is not an official Gram Panchayat photograph."
              : "हे ग्रामपंचायतीचे अधिकृत छायाचित्र नाही."}
          </p>
          <ul className="essay-grid">
            {STORY_FRAMES.filter((frame) => frame.id !== "glimpse-tank" && frame.id !== "glimpse-planting").map((frame) => (
              <li key={frame.id}>
                <MediaFigure
                  src={frame.src}
                  width={frame.width}
                  height={frame.height}
                  alt={tx(frame.alt, locale)}
                  caption={withoutRepeatedPhotoCaveat(tx(frame.caption, locale))}
                  sizes="(min-width: 800px) 50vw, 100vw"
                />
              </li>
            ))}
          </ul>
        </section>
        <section className="stack" aria-labelledby="story-press">
          <h2 id="story-press">{en ? "Newspaper reports" : "वर्तमानपत्र नोंदी"}</h2>
          <p className="section-note">
            {tx(PRESS_NOTE, locale)} {copy.noteAppliesEveryCard}
          </p>
          <p className="section-note">
            {en
              ? "These are newspaper photographs, not official Gram Panchayat photographs."
              : "ही वर्तमानपत्राची छायाचित्रे आहेत, ग्रामपंचायतीची अधिकृत छायाचित्रे नाहीत."}
          </p>
          {reports.map((card) => (
            <RecordCard key={card.id} card={card} locale={locale} />
          ))}
        </section>
        <UpdatedLine locale={locale} iso="2026-12-29" />
      </div>
    </div>
  );
}
