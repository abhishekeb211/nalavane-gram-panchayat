import { formatDate, paragraphs, tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import { PRESS_NOTE, PRESS_PHOTOS, STORY_CARDS, STORY_FRAMES, type StoryCard } from "@/lib/story";
import { localeHref } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { Breadcrumbs, ExternalAnchor, UpdatedLine } from "./bits";
import { MediaFigure } from "./media-figure";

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
          caption={tx(photo.caption, locale)}
          sizes="(min-width: 800px) 720px, 100vw"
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
      <p className="pending-note">{tx(PRESS_NOTE, locale)}</p>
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
        <p>
          <a href={localeHref(locale, "/tourism")}>{locale === "en" ? "Tourism" : "पर्यटन"}</a>
        </p>
        <section className="stack" aria-labelledby="story-films">
          <h2 id="story-films">{locale === "en" ? "Films" : "चित्रपट"}</h2>
          {films.map((card) => (
            <RecordCard key={card.id} card={card} locale={locale} />
          ))}
        </section>
        <section className="stack" aria-labelledby="story-frames">
          <h2 id="story-frames">{locale === "en" ? "Frames from the films" : "चित्रपटांचे फ्रेम"}</h2>
          <p>
            {locale === "en"
              ? "The wide picture and the planting still are from the jalyukta film. The stage pictures are from Lokmat Sarpanch of the Year. These are film records, not official Gram Panchayat photographs."
              : "रुंद चित्र आणि रोप लावतानाचे चित्र जलयुक्त नळवणे या चित्रपटातील आहेत. मंचाची चित्रे लोकमत सरपंच ऑफ द इयर मधील आहेत. ही चित्रपट नोंद आहे, ग्रामपंचायतीची अधिकृत छायाचित्रे नाहीत."}
          </p>
          <ul className="essay-grid">
            {STORY_FRAMES.map((frame) => (
              <li key={frame.id}>
                <MediaFigure
                  src={frame.src}
                  width={frame.width}
                  height={frame.height}
                  alt={tx(frame.alt, locale)}
                  caption={tx(frame.caption, locale)}
                  sizes={frame.id === "glimpse-tank" ? "(min-width: 800px) 960px, 100vw" : "(min-width: 800px) 50vw, 100vw"}
                />
              </li>
            ))}
          </ul>
        </section>
        <section className="stack" aria-labelledby="story-press">
          <h2 id="story-press">{locale === "en" ? "Newspaper reports" : "वर्तमानपत्र नोंदी"}</h2>
          {reports.map((card) => (
            <RecordCard key={card.id} card={card} locale={locale} />
          ))}
        </section>
        <UpdatedLine locale={locale} iso="2026-12-17" />
      </div>
    </div>
  );
}
