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

function RecordCard({ card, locale }: { card: StoryCard; locale: Locale }) {
  return (
    <article className="card" id={card.id}>
      <h2>{tx(card.title, locale)}</h2>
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
        {locale === "en" ? "Source" : "स्रोत"}: {tx(card.source, locale)}
        {card.date ? ` · ${formatDate(card.date, locale)}` : ""}
      </p>
      {card.watchUrl ? (
        <p>
          <ExternalAnchor href={card.watchUrl}>
            {locale === "en" ? "Open on YouTube" : "युट्यूबवर उघडा"}
          </ExternalAnchor>
        </p>
      ) : null}
      {card.id === "press-drip" ? (
        <p>
          <a href={localeHref(locale, "/services/schemes")}>
            {locale === "en" ? "Government schemes" : "शासकीय योजना"}
          </a>
        </p>
      ) : null}
    </article>
  );
}

export async function StoryPage() {
  const locale = await getLocale();
  const copy = ui(locale);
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
        <h1>{locale === "en" ? "Village water story" : "गावाची पाणी कहाणी"}</h1>
        <p>
          {locale === "en"
            ? "The village page already records the Ane plateau as drought-prone. The films and newspapers below tell a water story for Nalavane Gram Panchayat, Junnar, Pune. Each card is a press or video record, not a Gram Panchayat resolution. A newspaper figure stays with that paper."
            : "गाव पान आणे पठार दुष्काळी भागात गणले जात असल्याचे आधीच नोंदवते. खालील चित्रपट आणि वर्तमानपत्रे नळवणे ग्रामपंचायत, जुन्नर, पुणे येथील पाणी कहाणी सांगतात. प्रत्येक कार्ड बातमी किंवा व्हिडिओ नोंद आहे, ग्रामपंचायत ठराव नाही. वर्तमानपत्राचा आकडा त्या पत्राचा राहतो."}
        </p>
        <WaterJourney locale={locale} />
        <section className="card" id="brief-tanks">
          <h2>{tx(BRIEF_WATER.title, locale)}</h2>
          <p>{tx(BRIEF_WATER.body, locale)}</p>
          <p className="meta">{locale === "en" ? "Source" : "स्रोत"}: {tx(BRIEF_SOURCE, locale)}</p>
        </section>
        <p>
          <a href={localeHref(locale, "/tourism")}>{locale === "en" ? "Tourism" : "पर्यटन"}</a>
        </p>
        <section className="stack" aria-labelledby="story-timeline">
          <h2 id="story-timeline">{locale === "en" ? "Recorded dates" : "नोंदलेल्या तारखा"}</h2>
          <ol className="timeline">
            <li>
              <a href={localeHref(locale, "/village/story#film-jalyukta")}>
                {locale === "en"
                  ? "12 October 2017 — the water film."
                  : "१२ ऑक्टोबर २०१७ — पाणी चित्रपट."}
              </a>
            </li>
            <li>
              {locale === "en" ? "28 June 2026 — " : "२८ जून २०२६ — "}
              <a href={localeHref(locale, "/village/story#press-morshet")}>
                {locale === "en" ? "Morshet" : "मोरशेत"}
              </a>
              {locale === "en" ? " and " : " आणि "}
              <a href={localeHref(locale, "/village/story#press-palasthika")}>
                {locale === "en" ? "Palasthika" : "पळसठिका"}
              </a>
              {locale === "en" ? " articles." : " बातम्या."}
            </li>
            <li>
              <a href={localeHref(locale, "/village/story#press-drip")}>
                {locale === "en"
                  ? "21 November 2026 — drip and sprinkler sets."
                  : "२१ नोव्हेंबर २०२६ — ठिबक आणि तुषार संच."}
              </a>
            </li>
            <li className="timeline-event">
              <a href={localeHref(locale, "/tourism#temple-event")}>
                {locale === "en"
                  ? "12 December 2026 — Champashashthi, a temple event, not a water work."
                  : "१२ डिसेंबर २०२६ — चंपाषष्ठी, मंदिरातील कार्यक्रम, पाणी काम नाही."}
              </a>
            </li>
          </ol>
        </section>
        <section className="stack" aria-labelledby="story-films">
          <h2 id="story-films">{locale === "en" ? "Films" : "चित्रपट"}</h2>
          <p className="section-note">
            {tx(PRESS_NOTE, locale)} {copy.noteAppliesEveryCard}
          </p>
          {films.map((card) => (
            <RecordCard key={card.id} card={card} locale={locale} />
          ))}
        </section>
        <section className="stack" aria-labelledby="story-frames-water">
          <h2 id="story-frames-water">{locale === "en" ? "Frames from the water film" : "पाणी चित्रपटाचे फ्रेम"}</h2>
          <p className="section-note">
            {locale === "en"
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
          <h2 id="story-frames-award">{locale === "en" ? "Frames from the award film" : "पुरस्कार चित्रपटाचे फ्रेम"}</h2>
          <p>
            {locale === "en"
              ? "The stage pictures are from Lokmat Sarpanch of the Year, 17 January 2018. They are not photographs of the tank work."
              : "मंचाची चित्रे लोकमत सरपंच ऑफ द इयर, १७ जानेवारी २०१८ मधील आहेत. ती तलावाच्या कामाची छायाचित्रे नाहीत."}
          </p>
          <p className="section-note">
            {locale === "en"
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
          <h2 id="story-press">{locale === "en" ? "Newspaper reports" : "वर्तमानपत्र नोंदी"}</h2>
          <p className="section-note">
            {tx(PRESS_NOTE, locale)} {copy.noteAppliesEveryCard}
          </p>
          <p className="section-note">
            {locale === "en"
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
