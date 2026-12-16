import Image from "next/image";
import { getFacilities, getPlaces, getVillage, mapPlaceChoices } from "@/lib/content";
import { tx } from "@/lib/format";
import { ui } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { CHECKLIST, DATED_RECORDS, PENDING, PROFILE_BLOCKS, VERIFY } from "@/lib/profile";
import { localeHref } from "@/lib/site";
import { Breadcrumbs, ExternalAnchor, UpdatedLine } from "./bits";
import { MapFrame } from "./map-frame";

export async function VillagePage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const village = getVillage();
  const blocks = ["about", "geography", "land", "people", "water"].map((id) => PROFILE_BLOCKS.find((block) => block.id === id)!);
  const special = PROFILE_BLOCKS.find((block) => block.id === "specialities")!;
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs locale={locale} items={[{ href: "/", label: "मुखपृष्ठ" }, { label: "गाव व पंचायत" }]} />
        <h1>{locale === "en" ? "Village and Panchayat" : "गाव व पंचायत"}</h1>
        {blocks.map((block) => (
          <section className="card" id={block.id} key={block.id}>
            <h2>{tx(block.title, locale)}</h2>
            <p>{tx(block.body, locale)}</p>
          </section>
        ))}
        <section className="card" id="officials">
          <h2>{copy.officials}</h2>
          <p><strong>{locale === "en" ? "Public records — current status after office verification" : "सार्वजनिक नोंदी — सद्य पदस्थिती कार्यालय पडताळणीनंतर"}</strong></p>
          <p>
            {locale === "en"
              ? "Nine elected members. The 2021 Sarpanch seat was reserved for a Scheduled Caste woman. The December 2026 list is not on eGramSwaraj, Meri Panchayat, or the Zilla Parishad public indexes."
              : "निवडून आलेले सदस्य ९. २०२१ चे सरपंच पद अनुसूचित जाती महिलांसाठी राखीव होते. डिसेंबर २०२६ ची यादी ई-ग्रामस्वराज, मेरी पंचायत किंवा जिल्हा परिषद सार्वजनिक निर्देशांकावर नाही."}
          </p>
          <p className="pending-note">{tx(PENDING, locale)}. {tx(VERIFY, locale)}.</p>
          <h3>{locale === "en" ? "Regional records — dated, not the current list" : "प्रादेशिक नोंदी — दिनांकित, सद्य यादी नाही"}</h3>
          {DATED_RECORDS.map((record) => (
            <article key={record.id}>
              <h4>{tx(record.title, locale)}</h4>
              <p>{tx(record.body, locale)}</p>
              <p><a href={localeHref(locale, record.href)}>{copy.view}</a></p>
            </article>
          ))}
          <p>{locale === "en" ? "The live ward list is awaiting the Gram Panchayat register. Ward numbers are not invented for these names." : "सद्य प्रभाग यादी ग्रामपंचायत नोंदवहीची वाट पाहते. या नावांना प्रभाग क्रमांक दिलेले नाहीत."}</p>
        </section>
        <section className="card" id="wards">
          <h2>{copy.wards}</h2>
          <p className="pending-note">{copy.wardsEmpty} {tx(VERIFY, locale)}.</p>
        </section>
        <section className="card" id="committees">
          <h2>{copy.committees}</h2>
          <p className="pending-note">{copy.committeesEmpty} {tx(VERIFY, locale)}.</p>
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
              ? "Cooperative society / dairy: not found online. Information awaiting update."
              : "सहकारी संस्था / दुग्ध संस्था: ऑनलाइन नोंद सापडली नाही. माहिती अद्ययावत करणे बाकी."}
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
                <p>{place.distance || (locale === "en" ? "Distance not stated" : "अंतर दिलेले नाही")}</p>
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
          <figure className="gallery-photo">
            <Image
              src="/images/khandoba-nalawane.jpg"
              alt={locale === "en" ? "Khandoba, described by the photographer as Nalawane" : "खंडोबा. छायाचित्रकाराच्या वर्णनानुसार नळवणे"}
              width={1280}
              height={1024}
              style={{ width: "100%", height: "auto" }}
            />
            <figcaption>
              {locale === "en" ? (
                <>
                  Subject: Khandoba. Photographer Dr.sachin23 described this as Nalawane. This is not a general photograph of the village and not a photograph of the Gram Panchayat office. Photographer:{" "}
                  <ExternalAnchor href="https://commons.wikimedia.org/wiki/User:Dr.sachin23">Dr.sachin23</ExternalAnchor>
                  . Licence:{" "}
                  <ExternalAnchor href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</ExternalAnchor>
                  . Source:{" "}
                  <ExternalAnchor href="https://commons.wikimedia.org/wiki/File:Khandobanalawane.jpg">Wikimedia Commons</ExternalAnchor>
                  .
                </>
              ) : (
                <>
                  विषय: खंडोबा. छायाचित्रकार Dr.sachin23 यांनी हे नळवणे (Nalawane) असे वर्णन केले आहे. हे गावाचे सर्वसाधारण छायाचित्र नाही आणि ग्रामपंचायत कार्यालयाचा फोटो नाही. छायाचित्रकार:{" "}
                  <ExternalAnchor href="https://commons.wikimedia.org/wiki/User:Dr.sachin23">Dr.sachin23</ExternalAnchor>
                  . परवाना:{" "}
                  <ExternalAnchor href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</ExternalAnchor>
                  . स्रोत:{" "}
                  <ExternalAnchor href="https://commons.wikimedia.org/wiki/File:Khandobanalawane.jpg">विकिमीडिया कॉमन्स</ExternalAnchor>
                  .
                </>
              )}
            </figcaption>
          </figure>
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
