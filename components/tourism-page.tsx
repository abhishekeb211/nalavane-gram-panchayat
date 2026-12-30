import type { ReactNode } from "react";
import { formatDate, paragraphs, tx } from "@/lib/format";
import { GALLERY_CELLS } from "@/lib/gallery";
import { getLocale } from "@/lib/locale";
import { CHAMPASHASHTHI_PHOTO, OUTSIDE_NOTE, STORY_FRAMES, TOURISM_ENTRIES, type TourismEntry } from "@/lib/story";
import { localeHref } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { Breadcrumbs, SourceStatus, UpdatedLine } from "./bits";
import { LicensedFigure, MediaFigure } from "./media-figure";

const ENTRY_BADGES: Record<string, { mr: string; en: string; warm?: boolean }> = {
  khanderay: { mr: "ग्रामदैवत · चैत्र पौर्णिमा यात्रा", en: "Village deity · Chaitra Purnima yatra", warm: true },
  "water-story": { mr: "पाणलोट व जलयुक्त प्रवास", en: "Watershed & Jalyukta story" },
  "temple-event": { mr: "चंपाषष्ठी बातमी नोंद", en: "Champashashthi press record", warm: true },
  shivneri: { mr: "ऐतिहासिक किल्ला · जुन्नर तालुका", en: "Historic fort · Junnar taluka" },
  naneghat: { mr: "प्राचीन डोंगरघाट · जुन्नर", en: "Ancient mountain pass · Junnar" },
  "ane-ghat": { mr: "आणे पठार मार्ग घाट", en: "Plateau ghat pass" },
  lenyadri: { mr: "अष्टविनायक व लेणी · जुन्नर", en: "Ashtavinayak shrine · Junnar", warm: true },
  ozar: { mr: "अष्टविनायक तीर्थक्षेत्र · जुन्नर", en: "Ashtavinayak shrine · Junnar", warm: true },
};

function PlaceCard({
  entry,
  locale,
  figure,
  hideNote = false,
}: {
  entry: TourismEntry;
  locale: Locale;
  figure?: ReactNode;
  hideNote?: boolean;
}) {
  const badge = ENTRY_BADGES[entry.id];
  return (
    <article className="card tourism-card" id={entry.id}>
      {badge ? (
        <span className={badge.warm ? "facility-tag is-warm" : "facility-tag"}>
          {locale === "en" ? badge.en : badge.mr}
        </span>
      ) : null}
      <h3>{tx(entry.title, locale)}</h3>
      {figure}
      {paragraphs(tx(entry.body, locale)).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p className="meta">
        {locale === "en" ? "Source" : "स्रोत"}: {tx(entry.source, locale)}
        {entry.date ? ` · ${formatDate(entry.date, locale)}` : ""}
      </p>
      {hideNote ? null : entry.note === OUTSIDE_NOTE ? (
        <p className="pending-note">{tx(entry.note, locale)}</p>
      ) : (
        <SourceStatus locale={locale}>
          <p>{tx(entry.note, locale)}</p>
        </SourceStatus>
      )}
      {entry.href.startsWith("/village/") ? (
        <p className="actions">
          <a className="btn secondary" href={localeHref(locale, entry.href)}>
            {locale === "en" ? "Village water story →" : "गावाची पाणी कहाणी →"}
          </a>
        </p>
      ) : null}
    </article>
  );
}

export async function TourismPage() {
  const locale = await getLocale();
  const village = TOURISM_ENTRIES.filter((entry) => entry.group === "village" && entry.id !== "tourism-intro");
  const nearby = TOURISM_ENTRIES.filter((entry) => entry.group === "junnar");
  const intro = TOURISM_ENTRIES.find((entry) => entry.id === "tourism-intro");
  const khandoba = GALLERY_CELLS.find((cell) => cell.id === "gramdaivat")?.photo;
  const junnarTown = GALLERY_CELLS.find((cell) => cell.id === "junnar-town")?.photo;
  const junnarMap = GALLERY_CELLS.find((cell) => cell.id === "junnar-taluka")?.photo;
  const tank = STORY_FRAMES.find((frame) => frame.id === "glimpse-tank");
  const figureFor = (entry: TourismEntry) => {
    if (entry.id === "khanderay" && khandoba) {
      return <LicensedFigure locale={locale} photo={khandoba} sizes="(min-width: 800px) 720px, 100vw" />;
    }
    if (entry.id === "temple-event") {
      return (
        <MediaFigure
          src={CHAMPASHASHTHI_PHOTO.src}
          width={CHAMPASHASHTHI_PHOTO.width}
          height={CHAMPASHASHTHI_PHOTO.height}
          alt={tx(CHAMPASHASHTHI_PHOTO.alt, locale)}
          caption={tx(CHAMPASHASHTHI_PHOTO.caption, locale)}
          sizes="(min-width: 800px) 474px, 100vw"
          cutout
        />
      );
    }
    if (entry.id === "water-story" && tank) {
      return (
        <MediaFigure
          src={tank.src}
          width={tank.width}
          height={tank.height}
          alt={tx(tank.alt, locale)}
          caption={tx(tank.caption, locale)}
          sizes="(min-width: 800px) 720px, 100vw"
        />
      );
    }
    return undefined;
  };
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs
          locale={locale}
          items={[
            { href: "/", label: "मुखपृष्ठ" },
            { label: "पर्यटन" },
          ]}
        />
        <h1>{locale === "en" ? "Tourism" : "पर्यटन"}</h1>
        {intro ? <p className="lede">{tx(intro.body, locale)}</p> : null}
        <section className="stack band-mint" aria-labelledby="tourism-village">
          <h2 id="tourism-village">{locale === "en" ? "In the village" : "गावात"}</h2>
          <p>
            {locale === "en"
              ? "What a visitor can see in Nalavane: the Khanderay temple, and the water-conservation story told in the films and the newspapers."
              : "नळवणे गावात पाहुण्याला खंडेराय मंदिर आणि चित्रपट व वर्तमानपत्रांतील पाणी कहाणी दिसते."}
          </p>
          {village.map((entry) => (
            <PlaceCard key={entry.id} entry={entry} locale={locale} figure={figureFor(entry)} />
          ))}
        </section>
        <section className="stack nearby" aria-labelledby="tourism-junnar">
          <h2 id="tourism-junnar">{locale === "en" ? "Nearby in Junnar" : "जुन्नरमधील जवळची ठिकाणे"}</h2>
          <p>
            {locale === "en"
              ? "Forts, ghats, and Ashtavinayak temples in Junnar taluka. They are not in Nalavane and are not run by Nalavane Gram Panchayat."
              : "जुन्नर तालुक्यातील किल्ले, घाट आणि अष्टविनायक मंदिरे. ती नळवणे गावात नाहीत आणि नळवणे ग्रामपंचायत ती चालवत नाही."}
          </p>
          <p className="section-note">{tx(OUTSIDE_NOTE, locale)}</p>
          <p>
            {locale === "en"
              ? "The pictures below are Junnar town and a 2010 taluka map. They do not show the forts or temples listed under them. Nalavane is not marked on that map."
              : "खालील चित्रे जुन्नर शहर आणि २०१० चा तालुका नकाशा आहेत. त्यांत खाली दिलेले किल्ले किंवा मंदिरे दिसत नाहीत. त्या नकाशावर नळवणे चिन्हांकित नाही."}
          </p>
          <div className="band two">
            {junnarTown ? <LicensedFigure locale={locale} photo={junnarTown} sizes="(min-width: 800px) 560px, 100vw" /> : null}
            {junnarMap ? <LicensedFigure locale={locale} photo={junnarMap} sizes="(min-width: 800px) 560px, 100vw" /> : null}
          </div>
          <div className="two-col">
            {nearby.map((entry) => (
              <PlaceCard key={entry.id} entry={entry} locale={locale} hideNote />
            ))}
          </div>
        </section>
        <p>
          <a href={localeHref(locale, "/village")}>{locale === "en" ? "Village and Panchayat" : "गाव व पंचायत"}</a>
          {" · "}
          <a href={localeHref(locale, "/village/story")}>{locale === "en" ? "Village water story" : "गावाची पाणी कहाणी"}</a>
        </p>
        <UpdatedLine locale={locale} iso="2026-12-17" />
      </div>
    </div>
  );
}
