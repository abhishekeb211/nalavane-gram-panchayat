import type { ReactNode } from "react";
import { getFacilities, getPlaces, getVillage, mapPlaceChoices } from "@/lib/content";
import { tx } from "@/lib/format";
import { GALLERY_CELLS } from "@/lib/gallery";
import { ui } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import {
  CHECKLIST,
  DATED_RECORDS,
  GRAM_SEVAK_BOARD,
  OFFICE_BOARD,
  OFFICE_BOARD_PHOTO,
  PENDING,
  PROFILE_BLOCKS,
  SARPANCH_BOARD,
  VERIFY,
  type PaintedTerm,
} from "@/lib/profile";
import { BRIEF_SOURCE, BRIEF_WATER, VILLAGE_BRIEF } from "@/lib/village-brief";
import type { Locale, LocalText } from "@/lib/types";
import { STORY_FRAMES } from "@/lib/story";
import { localeHref } from "@/lib/site";
import { EmptyStateArt } from "@/components/village-art";
import { Breadcrumbs, ExternalAnchor, UpdatedLine } from "./bits";
import {
  DemographicsAtlas,
  HamletSettlementChart,
  LandUseAtlas,
  LeadershipCenturyStrip,
  PercolationTankAtlas,
} from "./civic-visuals";
import { MapFrame } from "./map-frame";
import { LicensedFigure, MediaFigure } from "./media-figure";
import { PhotoGrid } from "./photo-grid";

const SENTENCE_ABBREV = ["चौ.कि.मी.", "कि.मी.", "B.O.", "S.O.", "C.D.", "डॉ.", "Dr."] as const;

function EmptyNote({ children }: { children: ReactNode }) {
  return (
    <div className="pending-note empty-state">
      <EmptyStateArt className="empty-art" />
      {children}
    </div>
  );
}

function Fold({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <details className="fold" open>
      <summary>{summary}</summary>
      {children}
    </details>
  );
}

function isSentenceStart(ch: string | undefined): boolean {
  if (!ch) return false;
  if (ch === "/" || ch === "," || ch === ")" || ch === "(") return false;
  return /[A-Za-z0-9\u0900-\u097F“"']/.test(ch);
}

function splitSentences(text: string): string[] {
  let protectedText = "";
  for (let i = 0; i < text.length; ) {
    const matched = SENTENCE_ABBREV.find((abbr) => text.startsWith(abbr, i));
    if (matched) {
      const after = text[i + matched.length];
      const next = text[i + matched.length + 1];
      const kmLike = matched === "कि.मी." || matched === "चौ.कि.मी.";
      const sentenceEnd = after === " " && isSentenceStart(next) && (kmLike || /[A-Z]/.test(next ?? ""));
      protectedText += sentenceEnd ? `${matched.slice(0, -1)}.` : matched.replaceAll(".", "\u0001");
      i += matched.length;
      continue;
    }
    protectedText += text[i];
    i += 1;
  }
  const raw = protectedText.split(". ");
  return raw
    .map((part, index) => {
      let sentence = part.replaceAll("\u0001", ".");
      if (index < raw.length - 1 && !sentence.endsWith(".")) sentence += ".";
      return sentence.trim();
    })
    .filter(Boolean);
}

function factLabel(sentence: string): string {
  const body = sentence.replace(/\.$/, "").trim();
  const colon = body.search(/[:：]/);
  if (colon > 0 && colon <= 48) return body.slice(0, colon).trim();
  const words = body.split(/\s+/).filter(Boolean);
  if (words.length <= 4) return body.replace(/[,:;]+$/, "");
  let label = "";
  let depth = 0;
  let taken = 0;
  for (const word of words) {
    label = label ? `${label} ${word}` : word;
    depth += (word.match(/[(\[]/g) ?? []).length;
    depth -= (word.match(/[)\]]/g) ?? []).length;
    taken += 1;
    if (taken >= 4 && depth <= 0) break;
  }
  return label.replace(/[,:;]+$/, "").trim();
}

function ProfileBody({ locale, body }: { locale: Locale; body: LocalText }) {
  const value = tx(body, locale);
  const sentences = splitSentences(value);
  if (sentences.length < 2 || sentences.join(" ") !== value) {
    return <p>{value}</p>;
  }
  return (
    <dl className="fact-rows">
      {sentences.map((sentence, index) => (
        <div key={`${index}-${sentence.slice(0, 32)}`}>
          <dt>{factLabel(sentence)}</dt>
          <dd>{sentence}</dd>
        </div>
      ))}
    </dl>
  );
}

function devanagariDigits(value: string): string {
  const digits = "०१२३४५६७८९";
  return value.replace(/\d/g, (digit) => digits[Number(digit)] ?? digit);
}

function unread(locale: Locale): string {
  return locale === "en" ? "Not clear" : "स्पष्ट नाही";
}

function placeDistance(distance: string | null, locale: Locale): string {
  if (!distance) return locale === "en" ? "Distance not stated" : "अंतर दिलेले नाही";
  if (locale !== "en") return distance;
  return distance
    .replaceAll("नैऋत्य", "southwest")
    .replaceAll("आग्नेय", "southeast")
    .replaceAll("वायव्य", "northwest")
    .replaceAll("ईशान्य", "northeast")
    .replaceAll("पूर्व", "east")
    .replaceAll("पश्चिम", "west")
    .replaceAll("उत्तर", "north")
    .replaceAll("दक्षिण", "south");
}

function boardCell(value: string | null, locale: Locale): string {
  if (value === null) return unread(locale);
  if (value === "") return "—";
  return locale === "en" ? value : devanagariDigits(value);
}

function boardName(name: PaintedTerm["name"], locale: Locale): string {
  const value = tx(name, locale).trim();
  return value || unread(locale);
}

function BoardTerms({
  locale,
  headingId,
  heading,
  rows,
}: {
  locale: Locale;
  headingId: string;
  heading: string;
  rows: PaintedTerm[];
}) {
  return (
    <>
      <h3 id={headingId}>{heading}</h3>
      <table className="board-table" aria-labelledby={headingId}>
        <thead>
          <tr>
            <th className="n" scope="col">{locale === "en" ? "No." : "क्र."}</th>
            <th scope="col">{locale === "en" ? "Name" : "नाव"}</th>
            <th className="when" scope="col">{locale === "en" ? "From" : "पासून"}</th>
            <th className="when" scope="col">{locale === "en" ? "To" : "पर्यंत"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${headingId}-${row.n}`}>
              <td>{locale === "en" ? row.n : devanagariDigits(String(row.n))}</td>
              <td>
                {boardName(row.name, locale)}
                {row.note ? <span className="board-note">{tx(row.note, locale)}</span> : null}
              </td>
              <td>{boardCell(row.from, locale)}</td>
              <td>{boardCell(row.to, locale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function facilityCategoryLabel(category: string, locale: Locale): string {
  if (locale !== "en") return category;
  const map: Record<string, string> = {
    शिक्षण: "Education",
    आरोग्य: "Health",
    टपाल: "Postal",
    वित्त: "Banking",
    व्यापार: "Commerce",
    सहकार: "Cooperative & Dairy",
    पाणी: "Water",
  };
  return map[category] ?? category;
}

export async function VillagePage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const village = getVillage();
  const blocks = ["about", "geography", "land", "people", "water", "directory"].map((id) => PROFILE_BLOCKS.find((block) => block.id === id)!);
  const special = PROFILE_BLOCKS.find((block) => block.id === "specialities")!;
  const tank = STORY_FRAMES.find((frame) => frame.id === "glimpse-tank");
  const khandoba = GALLERY_CELLS.find((cell) => cell.id === "gramdaivat")?.photo;
  const about = PROFILE_BLOCKS.find((block) => block.id === "about")!;
  const land = PROFILE_BLOCKS.find((block) => block.id === "land")!;
  const people = PROFILE_BLOCKS.find((block) => block.id === "people")!;
  const indexItems = [
    { id: "about", label: tx(about.title, locale) },
    { id: "geography", label: tx(blocks.find((block) => block.id === "geography")!.title, locale) },
    { id: "land", label: tx(land.title, locale) },
    { id: "people", label: tx(people.title, locale) },
    { id: "water", label: tx(blocks.find((block) => block.id === "water")!.title, locale) },
    { id: "directory", label: tx(blocks.find((block) => block.id === "directory")!.title, locale) },
    { id: "village-brief", label: tx(VILLAGE_BRIEF.title, locale) },
    { id: "brief-water", label: tx(BRIEF_WATER.title, locale) },
    { id: "officials", label: copy.officials },
    { id: "wards", label: copy.wards },
    { id: "committees", label: copy.committees },
    { id: "facilities", label: copy.facilities },
    { id: "places", label: copy.places },
    { id: "specialities", label: tx(special.title, locale) },
    { id: "gallery", label: copy.gallery },
    { id: "checklist", label: locale === "en" ? "Still to verify at the office" : "कार्यालय पडताळणी बाकी" },
  ];
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs locale={locale} items={[{ href: "/", label: "मुखपृष्ठ" }, { label: "गाव व पंचायत" }]} />
        <h1>{locale === "en" ? "Village and Panchayat" : "गाव व पंचायत"}</h1>
        <section className="card" aria-labelledby="key-facts-heading">
          <h2 id="key-facts-heading">{copy.keyFacts}</h2>
          <dl className="fact-rows">
            <div>
              <dt>{locale === "en" ? "Population, Census 2011" : "लोकसंख्या, जनगणना २०११"}</dt>
              <dd>
                {locale === "en" ? "1,755" : "१,७५५"}
                <p className="meta">
                  {locale === "en"
                    ? "Source: Census 2011. The official figure is Census 2011."
                    : "स्रोत: जनगणना २०११. अधिकृत आकडा जनगणना २०११ चा आहे."}
                </p>
              </dd>
            </div>
            <div>
              <dt>{locale === "en" ? "Land use, Census 2011" : "जमीन वापर, जनगणना २०११"}</dt>
              <dd>
                {locale === "en" ? "2,068 ha" : "२,०६८ हेक्टर"}
                <p className="meta">
                  {locale === "en"
                    ? "Source: Census 2011. Total geographical area 2,068 ha (20.68 km²)."
                    : "स्रोत: जनगणना २०११. एकूण भौगोलिक क्षेत्र २,०६८ हेक्टर (२०.६८ चौ.कि.मी.)."}
                </p>
              </dd>
            </div>
            <div>
              <dt>{locale === "en" ? "Primary PIN" : "प्राथमिक पिन"}</dt>
              <dd>
                {locale === "en" ? "412410" : "४१२४१०"}
                <p className="meta">
                  {locale === "en"
                    ? "Sources: India Post directory, ECI draft roll 2026, Maharashtra gazette."
                    : "स्रोत: इंडिया पोस्ट निर्देशिका, निवडणूक आयोगाची २०२६ मसुदा यादी, महाराष्ट्र राजपत्र."}
                </p>
              </dd>
            </div>
            <div>
              <dt>{locale === "en" ? "Gram Panchayat LGD" : "ग्रामपंचायत एलजीडी"}</dt>
              <dd>
                {locale === "en" ? "185977" : "१८५९७७"}
                <p className="meta">
                  {locale === "en"
                    ? "Gram Panchayat name Nalavane, LGD 185977 (updated through 21 October 2026)."
                    : "ग्रामपंचायत नाव नळवणे, एलजीडी १८५९७७ (अद्यतन २१ ऑक्टोबर २०२६ पर्यंत)."}
                </p>
              </dd>
            </div>
          </dl>
        </section>
        <section className="band two band-water" aria-label={locale === "en" ? "Water and the village deity" : "पाणी आणि ग्रामदैवत"}>
          {tank ? (
            <article className="band-card">
              <h2>{locale === "en" ? "A frame from the water film" : "पाणी चित्रपटातील फ्रेम"}</h2>
              <MediaFigure
                src={tank.src}
                width={tank.width}
                height={tank.height}
                alt={tx(tank.alt, locale)}
                caption={tx(tank.caption, locale)}
                sizes="(min-width: 800px) 560px, 100vw"
              />
              <p className="actions">
                <a className="btn" href={localeHref(locale, "/village/story")}>
                  {locale === "en" ? "Water story" : "पाणी कहाणी"}
                </a>
              </p>
            </article>
          ) : null}
          {khandoba ? (
            <article className="band-card">
              <h2>{locale === "en" ? "Idol of Khandoba" : "खंडोबाची मूर्ती"}</h2>
              <LicensedFigure locale={locale} photo={khandoba} sizes="(min-width: 800px) 560px, 100vw" />
              <p className="actions">
                <a className="btn secondary" href={localeHref(locale, "/tourism#khanderay")}>
                  {locale === "en" ? "Tourism" : "पर्यटन"}
                </a>
              </p>
            </article>
          ) : null}
        </section>
        <div className="village-layout">
          <nav className="section-index" aria-label={copy.sectionIndex}>
            <ul>
              {indexItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="stack">
            {blocks.map((block) => (
              <section className="card" id={block.id} key={block.id} aria-labelledby={`${block.id}-heading`}>
                <h2 id={`${block.id}-heading`}>{tx(block.title, locale)}</h2>
                {block.id === "land" ? <LandUseAtlas locale={locale} /> : null}
                {block.id === "people" ? <DemographicsAtlas locale={locale} /> : null}
                {block.id === "directory" ? (
                  <Fold summary={copy.openSection}>
                    <ProfileBody locale={locale} body={block.body} />
                  </Fold>
                ) : (
                  <ProfileBody locale={locale} body={block.body} />
                )}
              </section>
            ))}
            <section className="card" id="village-brief" aria-labelledby="village-brief-heading">
              <h2 id="village-brief-heading">{tx(VILLAGE_BRIEF.title, locale)}</h2>
              <HamletSettlementChart locale={locale} />
              <Fold summary={copy.openSection}>
                <p>{tx(VILLAGE_BRIEF.intro, locale)}</p>
                <ul>
                  {VILLAGE_BRIEF.facts.map((fact) => (
                    <li key={fact.mr}>{tx(fact, locale)}</li>
                  ))}
                </ul>
                <p>{tx(VILLAGE_BRIEF.conflicts, locale)}</p>
                <p>{tx(VILLAGE_BRIEF.page5, locale)}</p>
                <p className="meta">{locale === "en" ? "Source" : "स्रोत"}: {tx(BRIEF_SOURCE, locale)}</p>
              </Fold>
            </section>
            <section className="card" id="brief-water" aria-labelledby="brief-water-heading">
              <h2 id="brief-water-heading">{tx(BRIEF_WATER.title, locale)}</h2>
              <PercolationTankAtlas locale={locale} />
              <p>{tx(BRIEF_WATER.body, locale)}</p>
              <p>{tx(BRIEF_WATER.hamlets, locale)}</p>
              <p className="meta">{locale === "en" ? "Source" : "स्रोत"}: {tx(BRIEF_SOURCE, locale)}</p>
            </section>
            <section className="card" id="officials" aria-labelledby="officials-heading">
              <h2 id="officials-heading">{copy.officials}</h2>
              <p><strong>{locale === "en" ? "Public records — current status after office verification" : "सार्वजनिक नोंदी — सद्य पदस्थिती कार्यालय पडताळणीनंतर"}</strong></p>
              <p>
                {locale === "en"
                  ? "Nine elected members. The 2021 Sarpanch seat was reserved for a Scheduled Caste woman. The December 2026 list is not on eGramSwaraj, Meri Panchayat, or the Zilla Parishad public indexes."
                  : "निवडून आलेले सदस्य ९. २०२१ चे सरपंच पद अनुसूचित जाती महिलांसाठी राखीव होते. डिसेंबर २०२६ ची यादी ई-ग्रामस्वराज, मेरी पंचायत किंवा जिल्हा परिषद सार्वजनिक निर्देशांकावर नाही."}
              </p>
              <p className="pending-note">{tx(PENDING, locale)}. {tx(VERIFY, locale)}.</p>
              <h3>{locale === "en" ? "Painted office board" : "रंगवलेला कार्यालय फलक"}</h3>
              <p>{tx(OFFICE_BOARD.body, locale)}</p>
              <LeadershipCenturyStrip locale={locale} />
              <figure className="board-figure">
                <a href={OFFICE_BOARD_PHOTO.src} target="_blank" rel="noopener noreferrer" className="board-zoom">
                  {/* Static public photograph; width and height are set on the element. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={OFFICE_BOARD_PHOTO.src}
                    width={OFFICE_BOARD_PHOTO.width}
                    height={OFFICE_BOARD_PHOTO.height}
                    alt={tx(OFFICE_BOARD_PHOTO.alt, locale)}
                  />
                  <span className="board-zoom-hint">
                    {locale === "en" ? "Open full-size image" : "पूर्ण आकाराचे छायाचित्र उघडा"}
                    <span className="visually-hidden"> ({copy.external})</span>
                  </span>
                </a>
              </figure>
              <p className="meta">
                {locale === "en"
                  ? "Not clear means that glyph could not be read in the photograph, so that cell is left out. A dash means the board does not paint an end year or date. The dash does not show a current post."
                  : "स्पष्ट नाही म्हणजे ते अक्षर या छायाचित्रात वाचता आले नाही, म्हणून तो रकाना येथे दिलेला नाही. — म्हणजे फलकावर समाप्ती वर्ष किंवा दिनांक रंगवलेला नाही. तो डॅश सद्य पद दाखवत नाही."}
              </p>
              <Fold summary={copy.openSection}>
                <BoardTerms
                  locale={locale}
                  headingId="sarpanch-terms"
                  heading={locale === "en" ? "Sarpanch terms" : "सरपंच कालवधी"}
                  rows={SARPANCH_BOARD}
                />
                <BoardTerms
                  locale={locale}
                  headingId="gram-sevak-terms"
                  heading={locale === "en" ? "Gram Sevak terms" : "ग्रामसेवक कालावधी"}
                  rows={GRAM_SEVAK_BOARD}
                />
              </Fold>
              <h3>{locale === "en" ? "Regional records — dated, not the current list" : "प्रादेशिक नोंदी — दिनांकित, सद्य यादी नाही"}</h3>
              {DATED_RECORDS.map((record) => (
                <article key={record.id}>
                  <h4>{tx(record.title, locale)}</h4>
                  <p>{tx(record.body, locale)}</p>
                </article>
              ))}
              <p>{locale === "en" ? "The live ward list is awaiting the Gram Panchayat register. Ward numbers are not invented for these names." : "सद्य प्रभाग यादी ग्रामपंचायत नोंदवहीची वाट पाहते. या नावांना प्रभाग क्रमांक दिलेले नाहीत."}</p>
            </section>
            <section className="card" id="wards" aria-labelledby="wards-heading">
              <h2 id="wards-heading">{copy.wards}</h2>
              <EmptyNote>{copy.wardsEmpty} {tx(VERIFY, locale)}.</EmptyNote>
            </section>
            <section className="card" id="committees" aria-labelledby="committees-heading">
              <h2 id="committees-heading">{copy.committees}</h2>
              <EmptyNote>{copy.committeesEmpty} {tx(VERIFY, locale)}.</EmptyNote>
            </section>
            <section className="card" id="facilities" aria-labelledby="facilities-heading">
              <h2 id="facilities-heading">{copy.facilities}</h2>
              <div className="facility-grid">
                {getFacilities().filter((item) => item.status === "published").map((item) => (
                  <article className="facility-card" key={item.id}>
                    <span className="facility-tag">{facilityCategoryLabel(item.category, locale)}</span>
                    <h3>{tx(item.name, locale)}</h3>
                    <p>{item.detail ? tx(item.detail, locale) : null}</p>
                    {item.source ? <p className="meta">{locale === "en" ? "Source" : "स्रोत"}: {tx(item.source, locale)}</p> : null}
                  </article>
                ))}
              </div>
              <p className="pending-note">
                {locale === "en"
                  ? "The supplied village brief names 1 cooperative society and 1 milk dairy as of 1 April 2025. Names and current office confirmation are still pending."
                  : "पुरवलेल्या गाव माहितीत १ एप्रिल २०२५ रोजी सहकारी संस्था ०१ आणि दुग्ध डेअरी ०१ आहेत. नावे आणि सद्य कार्यालय पुष्टी बाकी."}
              </p>
            </section>
            <section className="card" id="places" aria-labelledby="places-heading">
              <h2 id="places-heading">{copy.places}</h2>
              <p>{locale === "en" ? "Neighbouring villages, not tourist attractions." : "शेजारी गावे. ही पर्यटन स्थळे नाहीत."}</p>
              <MapFrame locale={locale} places={mapPlaceChoices()} />
              <ul className="card-grid">
                {getPlaces().filter((place) => place.status === "published").map((place) => (
                  <li className="card" key={place.id}>
                    <h3>{tx(place.name, locale)}</h3>
                    <p>{placeDistance(place.distance, locale)}</p>
                    {place.accessibilityNote ? <p className="meta">{tx(place.accessibilityNote, locale)}</p> : null}
                    {place.directionsUrl ? (
                      <p><ExternalAnchor href={place.directionsUrl}>{copy.directions}</ExternalAnchor></p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
            <section className="card" id="specialities" aria-labelledby="specialities-heading">
              <h2 id="specialities-heading">{tx(special.title, locale)}</h2>
              <ProfileBody locale={locale} body={special.body} />
            </section>
            <section className="card" id="gallery" aria-labelledby="gallery-heading">
              <h2 id="gallery-heading">{copy.gallery}</h2>
              <p>
                <a href={localeHref(locale, "/village/story")}>
                  {locale === "en" ? "Village water story" : "गावाची पाणी कहाणी"}
                </a>
                {locale === "en"
                  ? " — frames from two films, and newspaper reports."
                  : " — दोन चित्रपटांचे फ्रेम आणि वर्तमानपत्र नोंदी."}
              </p>
              <p className="section-note">
                {locale === "en"
                  ? "These are not office-approved photographs and not Gram Panchayat resolutions."
                  : "ही कार्यालय-मंजूर छायाचित्रे नाहीत आणि ग्रामपंचायत ठराव नाहीत."}
              </p>
              <PhotoGrid locale={locale} />
            </section>
            <section className="card" id="checklist" aria-labelledby="checklist-heading">
              <h2 id="checklist-heading">{locale === "en" ? "Still to verify at the office" : "कार्यालय पडताळणी बाकी"}</h2>
              <Fold summary={copy.openSection}>
                <ul>
                  {CHECKLIST.map((item) => (
                    <li key={item.mr}>{tx(item, locale)}</li>
                  ))}
                </ul>
              </Fold>
            </section>
            <UpdatedLine locale={locale} iso={village.updatedAt} />
          </div>
        </div>
      </div>
    </div>
  );
}
