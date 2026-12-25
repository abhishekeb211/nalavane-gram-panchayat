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
import type { Locale } from "@/lib/types";
import { STORY_FRAMES } from "@/lib/story";
import { localeHref } from "@/lib/site";
import { EmptyStateArt } from "@/components/village-art";
import { Breadcrumbs, ExternalAnchor, UpdatedLine } from "./bits";
import { MapFrame } from "./map-frame";
import { LicensedFigure, MediaFigure } from "./media-figure";
import { PhotoGrid } from "./photo-grid";

function EmptyNote({ children }: { children: ReactNode }) {
  return (
    <div className="pending-note empty-state">
      <EmptyStateArt className="empty-art" />
      {children}
    </div>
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

export async function VillagePage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const village = getVillage();
  const blocks = ["about", "geography", "land", "people", "water", "directory"].map((id) => PROFILE_BLOCKS.find((block) => block.id === id)!);
  const special = PROFILE_BLOCKS.find((block) => block.id === "specialities")!;
  const tank = STORY_FRAMES.find((frame) => frame.id === "glimpse-tank");
  const khandoba = GALLERY_CELLS.find((cell) => cell.id === "gramdaivat")?.photo;
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs locale={locale} items={[{ href: "/", label: "मुखपृष्ठ" }, { label: "गाव व पंचायत" }]} />
        <h1>{locale === "en" ? "Village and Panchayat" : "गाव व पंचायत"}</h1>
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
                sizes="(min-width: 800px) 40vw, 100vw"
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
              <LicensedFigure locale={locale} photo={khandoba} sizes="(min-width: 800px) 40vw, 100vw" />
              <p className="actions">
                <a className="btn secondary" href={localeHref(locale, "/tourism#khanderay")}>
                  {locale === "en" ? "Tourism" : "पर्यटन"}
                </a>
              </p>
            </article>
          ) : null}
        </section>
        {blocks.map((block) => (
          <section className="card" id={block.id} key={block.id}>
            <h2>{tx(block.title, locale)}</h2>
            <p>{tx(block.body, locale)}</p>
          </section>
        ))}
        <section className="card" id="village-brief">
          <h2>{tx(VILLAGE_BRIEF.title, locale)}</h2>
          <p>{tx(VILLAGE_BRIEF.intro, locale)}</p>
          <ul>
            {VILLAGE_BRIEF.facts.map((fact) => (
              <li key={fact.mr}>{tx(fact, locale)}</li>
            ))}
          </ul>
          <p>{tx(VILLAGE_BRIEF.conflicts, locale)}</p>
          <p>{tx(VILLAGE_BRIEF.page5, locale)}</p>
          <p className="meta">{locale === "en" ? "Source" : "स्रोत"}: {tx(BRIEF_SOURCE, locale)}</p>
        </section>
        <section className="card" id="brief-water">
          <h2>{tx(BRIEF_WATER.title, locale)}</h2>
          <p>{tx(BRIEF_WATER.body, locale)}</p>
          <p>{tx(BRIEF_WATER.hamlets, locale)}</p>
          <p className="meta">{locale === "en" ? "Source" : "स्रोत"}: {tx(BRIEF_SOURCE, locale)}</p>
        </section>
        <section className="card" id="officials">
          <h2>{copy.officials}</h2>
          <p><strong>{locale === "en" ? "Public records — current status after office verification" : "सार्वजनिक नोंदी — सद्य पदस्थिती कार्यालय पडताळणीनंतर"}</strong></p>
          <p>
            {locale === "en"
              ? "Nine elected members. The 2021 Sarpanch seat was reserved for a Scheduled Caste woman. The December 2026 list is not on eGramSwaraj, Meri Panchayat, or the Zilla Parishad public indexes."
              : "निवडून आलेले सदस्य ९. २०२१ चे सरपंच पद अनुसूचित जाती महिलांसाठी राखीव होते. डिसेंबर २०२६ ची यादी ई-ग्रामस्वराज, मेरी पंचायत किंवा जिल्हा परिषद सार्वजनिक निर्देशांकावर नाही."}
          </p>
          <p className="pending-note">{tx(PENDING, locale)}. {tx(VERIFY, locale)}.</p>
          <h3>{locale === "en" ? "Painted office board" : "रंगवलेला कार्यालय फलक"}</h3>
          <p>{tx(OFFICE_BOARD.body, locale)}</p>
          <figure className="board-figure">
            {/* Static public photograph; width and height are set on the element. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={OFFICE_BOARD_PHOTO.src}
              width={OFFICE_BOARD_PHOTO.width}
              height={OFFICE_BOARD_PHOTO.height}
              alt={tx(OFFICE_BOARD_PHOTO.alt, locale)}
            />
          </figure>
          <p className="meta">
            {locale === "en"
              ? "Not clear means that glyph could not be read in the photograph, so that cell is left out. A dash means the board does not paint an end year or date. The dash does not show a current post."
              : "स्पष्ट नाही म्हणजे ते अक्षर या छायाचित्रात वाचता आले नाही, म्हणून तो रकाना येथे दिलेला नाही. — म्हणजे फलकावर समाप्ती वर्ष किंवा दिनांक रंगवलेला नाही. तो डॅश सद्य पद दाखवत नाही."}
          </p>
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
          <h3>{locale === "en" ? "Regional records — dated, not the current list" : "प्रादेशिक नोंदी — दिनांकित, सद्य यादी नाही"}</h3>
          {DATED_RECORDS.map((record) => (
            <article key={record.id}>
              <h4>{tx(record.title, locale)}</h4>
              <p>{tx(record.body, locale)}</p>
            </article>
          ))}
          <p>{locale === "en" ? "The live ward list is awaiting the Gram Panchayat register. Ward numbers are not invented for these names." : "सद्य प्रभाग यादी ग्रामपंचायत नोंदवहीची वाट पाहते. या नावांना प्रभाग क्रमांक दिलेले नाहीत."}</p>
        </section>
        <section className="card" id="wards">
          <h2>{copy.wards}</h2>
          <EmptyNote>{copy.wardsEmpty} {tx(VERIFY, locale)}.</EmptyNote>
        </section>
        <section className="card" id="committees">
          <h2>{copy.committees}</h2>
          <EmptyNote>{copy.committeesEmpty} {tx(VERIFY, locale)}.</EmptyNote>
        </section>
        <section className="card" id="facilities">
          <h2>{copy.facilities}</h2>
          <div className="stack">
            {getFacilities().filter((item) => item.status === "published").map((item) => (
              <article key={item.id}>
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
        <section className="card" id="places">
          <h2>{copy.places}</h2>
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
        <section className="card" id="specialities">
          <h2>{tx(special.title, locale)}</h2>
          <p>{tx(special.body, locale)}</p>
        </section>
        <section className="card" id="gallery">
          <h2>{copy.gallery}</h2>
          <p>
            <a href={localeHref(locale, "/village/story")}>
              {locale === "en" ? "Village water story" : "गावाची पाणी कहाणी"}
            </a>
            {locale === "en"
              ? " — frames from two films, and newspaper reports. These are not office-approved photographs and not Gram Panchayat resolutions."
              : " — दोन चित्रपटांचे फ्रेम आणि वर्तमानपत्र नोंदी. ही कार्यालय-मंजूर छायाचित्रे नाहीत आणि ग्रामपंचायत ठराव नाहीत."}
          </p>
          <PhotoGrid locale={locale} />
        </section>
        <section className="card" id="checklist">
          <h2>{locale === "en" ? "Still to verify at the office" : "कार्यालय पडताळणी बाकी"}</h2>
          <ul>
            {CHECKLIST.map((item) => (
              <li key={item.mr}>{tx(item, locale)}</li>
            ))}
          </ul>
        </section>
        <UpdatedLine locale={locale} iso={village.updatedAt} />
      </div>
    </div>
  );
}
