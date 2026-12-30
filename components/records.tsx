import type { ReactNode } from "react";
import { PORTAL_NOTES } from "@/lib/service-catalog";
import { PROFILE_BLOCKS } from "@/lib/profile";
import { BRIEF_SOURCE, BRIEF_WORKS } from "@/lib/village-brief";
import {
  archivedNotices,
  currentNotices,
  fileSizeLabel,
  regionalNews,
  getDocument,
  getNotice,
  getNotices,
  getService,
  getServices,
  getWork,
  isApprovedPublic,
  publicDocuments,
  publicWorks,
  publishedResolutions,
  upcomingMeetings,
} from "@/lib/content";
import { englishMissing, formatDate, paragraphs, tx, withoutRepeatedPhotoCaveat } from "@/lib/format";
import { DOC_CATEGORIES, docCategoryLabel, ui, workStatusLabel } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { PRESS_PHOTOS } from "@/lib/story";
import { SITE, localeHref } from "@/lib/site";
import type { DocCategory, DocRecord, Locale, Notice, Service, Work, WorkStatus } from "@/lib/types";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EmptyStateArt, ServiceIcon, StepIcon } from "@/components/village-art";
import { Breadcrumbs, ExternalAnchor, Related, UpdatedLine } from "./bits";
import { BriefWorksLedger } from "./civic-visuals";
import { MediaFigure } from "./media-figure";

const ILLUSTRATED_SERVICES = [
  "birth-certificate",
  "death-certificate",
  "marriage-registration",
  "no-dues",
  "namuna-8",
  "niradhar",
  "bpl",
  "local-certificates",
  "schemes",
] as const;

type IllustratedServiceId = (typeof ILLUSTRATED_SERVICES)[number];

function illustratedServiceId(id: string): id is IllustratedServiceId {
  return (ILLUSTRATED_SERVICES as readonly string[]).includes(id);
}

function workStatusClass(work: { workStatus?: string }): string | undefined {
  const status = work.workStatus;
  if (status !== "planned" && status !== "ongoing" && status !== "complete") return undefined;
  return `status-${status}`;
}

function EmptyNote({
  children,
  kind = "generic",
}: {
  children: ReactNode;
  kind?: "generic" | "notice" | "work";
}) {
  return (
    <div className="pending-note empty-state">
      <EmptyStateArt className="empty-art" kind={kind} />
      {children}
    </div>
  );
}

function documentStepFact(service: Service, locale: Locale): string {
  const names = service.documents.map((item) => tx(item, locale)).filter(Boolean);
  if (!names.length) return "";
  const count = names.length;
  const countLabel =
    locale === "en"
      ? `${count} ${count === 1 ? "document" : "documents"}`
      : `${count.toLocaleString("mr-IN")} ${count === 1 ? "कागदपत्र" : "कागदपत्रे"}`;
  return `${countLabel}: ${names.join(locale === "en" ? "; " : "; ")}`;
}

function applyStepFact(service: Service, locale: Locale): string {
  const where = service.charter ? tx(service.charter.where, locale) : "";
  if (!service.showPortal) return where;
  const portal =
    locale === "en"
      ? "You can also apply on the official portal."
      : "अधिकृत पोर्टलवरही अर्ज करता येतो.";
  return where ? `${where}. ${portal}` : portal;
}

function ServiceSteps({ service, locale }: { service: Service; locale: Locale }) {
  const documents = documentStepFact(service, locale);
  const charter = service.charter;
  if (!documents && !charter) return null;
  return (
    <ol className="step-row">
      {documents ? (
        <li className="step-card">
          <StepIcon id="documents" />
          <strong>{locale === "en" ? "Documents" : "कागदपत्रे"}</strong>
          <p>{documents}</p>
        </li>
      ) : null}
      {charter ? (
        <li className="step-card">
          <StepIcon id="fee" />
          <strong>{locale === "en" ? "Fee and time" : "शुल्क आणि मुदत"}</strong>
          <p>
            {tx(charter.fee, locale)} · {tx(charter.time, locale)}
          </p>
        </li>
      ) : null}
      {charter ? (
        <li className="step-card">
          <StepIcon id="apply" />
          <strong>{locale === "en" ? "Where to apply" : "कुठे अर्ज करावा"}</strong>
          <p>{applyStepFact(service, locale)}</p>
        </li>
      ) : null}
    </ol>
  );
}

function EnglishNote({ locale, missing }: { locale: Locale; missing: boolean }) {
  if (locale !== "en" || !missing) return null;
  return <p className="meta">{ui(locale).englishPending}</p>;
}

function namedApprover(value: string | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function ServicesPage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const services = getServices();
  const en = locale === "en";
  const journey = en
    ? [
        { n: "1", title: "Check papers & fee", desc: "Review required documents and the RTS charter timeline below." },
        { n: "2", title: "Apply at office or portal", desc: "Submit at Nalavane GP office or online via Aaple Sarkar." },
        { n: "3", title: "Track & appeal right", desc: "Receive within charter days, with 1st & 2nd appeal protection." },
      ]
    : [
        { n: "१", title: "कागदपत्रे व शुल्क तपासा", desc: "खालील सेवा कार्डावर आवश्यक पुरावे आणि सनद मुदत पाहा." },
        { n: "२", title: "कार्यालय किंवा पोर्टलवर अर्ज", desc: "ग्रामपंचायत कार्यालयात किंवा आपले सरकार पोर्टलवर अर्ज करा." },
        { n: "३", title: "सनद मुदत व अपील हक्क", desc: "ठरलेल्या दिवसांत सेवा व विलंबास पहिले/दुसरे अपील संरक्षण." },
      ];
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs locale={locale} items={[{ href: "/", label: "मुखपृष्ठ" }, { label: "नागरिक सेवा" }]} />
        <h1>{en ? "Citizen Services" : "नागरिक सेवा"}</h1>
        <p className="lede">{copy.servicesIntro}</p>
        <ol className="process-banner" aria-label={en ? "How citizen services work" : "सेवा अर्जाचे ३ टप्पे"}>
          {journey.map((step) => (
            <li key={step.n} className="process-step">
              <span className="process-num" aria-hidden="true">{step.n}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <section className="band-mint">
          <div className="card-grid three">
            {services.map((service) => {
              const docCount = service.documents.length;
              const isFree = service.charter && (service.charter.fee.en === "Free" || service.charter.fee.mr === "मोफत");
              return (
                <article className="card service-catalog-card" key={service.id} id={service.id}>
                  <div className="service-card-top">
                    {illustratedServiceId(service.id) ? (
                      <span className="service-icon">
                        <ServiceIcon id={service.id} />
                      </span>
                    ) : null}
                    {service.charter ? (
                      <span className="charter-kicker">{en ? "RTS Charter" : "राज्य सेवा सनद"}</span>
                    ) : null}
                  </div>
                  <h2>{tx(service.title, locale)}</h2>
                  {service.charter || docCount > 0 ? (
                    <div className="charter-chips">
                      {service.charter ? (
                        <span className="charter-chip">
                          {en ? "Time:" : "मुदत:"} <strong>{tx(service.charter.time, locale)}</strong>
                        </span>
                      ) : null}
                      {service.charter ? (
                        <span className={isFree ? "charter-chip is-free" : "charter-chip"}>
                          {en ? "Fee:" : "शुल्क:"} <strong>{tx(service.charter.fee, locale)}</strong>
                        </span>
                      ) : null}
                      {docCount > 0 ? (
                        <span className="charter-chip">
                          {en ? `${docCount} docs` : `${docCount.toLocaleString("mr-IN")} कागदपत्रे`}
                        </span>
                      ) : null}
                      {service.showPortal ? (
                        <span className="charter-chip is-portal">
                          {en ? "Online + Office" : "ऑनलाइन + कार्यालय"}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  <p>{tx(service.summary, locale)}</p>
                  <p className="actions">
                    <a className="btn" href={localeHref(locale, `/services/${service.id}`)}>{copy.view}</a>
                  </p>
                </article>
              );
            })}
          </div>
        </section>
        <section className="card">
          <h2>{locale === "en" ? "Other government portals" : "इतर शासकीय पोर्टल"}</h2>
          {PORTAL_NOTES.map((note) => (
            <p key={note.mr}>{tx(note, locale)}</p>
          ))}
          <p>
            <ExternalAnchor href="https://aaplesarkar.mahaonline.gov.in/">
              {locale === "en" ? "Aaple Sarkar" : "आपले सरकार"}
            </ExternalAnchor>
          </p>
        </section>
        <UpdatedLine locale={locale} iso="2026-12-16" />
      </div>
    </div>
  );
}

export async function ServiceDetail({ slug }: { slug: string }) {
  const service = getService(slug);
  if (!service) notFound();
  const locale = await getLocale();
  const others = getServices().filter((item) => item.id !== service.id).slice(0, 3);
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs
          locale={locale}
          items={[
            { href: "/", label: "मुखपृष्ठ" },
            { href: "/services", label: "नागरिक सेवा" },
            { label: tx(service.title, locale) },
          ]}
        />
        {service.placeholder ? <ServicePlaceholder service={service} locale={locale} /> : <ServiceArticle service={service} locale={locale} />}
        <Related
          locale={locale}
          links={[
            ...others.map((item) => ({ href: `/services/${item.id}`, label: tx(item.title, locale) })),
            { href: "/documents", label: locale === "en" ? "Documents" : "दस्तऐवज" },
            { href: "/contact", label: locale === "en" ? "Contact" : "संपर्क" },
          ]}
        />
        <UpdatedLine locale={locale} iso={service.updatedAt} />
      </div>
    </div>
  );
}

function ServiceArticle({ service, locale }: { service: Service; locale: Locale }) {
  const copy = ui(locale);
  return (
    <article className="stack">
      {illustratedServiceId(service.id) ? (
        <span className="service-icon">
          <ServiceIcon id={service.id} />
        </span>
      ) : null}
      <h1>{tx(service.title, locale)}</h1>
      <EnglishNote locale={locale} missing={englishMissing(service.title)} />
      <p>{tx(service.summary, locale)}</p>
      <ServiceSteps service={service} locale={locale} />
      <section>
        <h2>{copy.eligibility}</h2>
        <p>{tx(service.eligibility, locale)}</p>
      </section>
      <section className="band-water">
        <h2>{copy.docsNeeded}</h2>
        <p className="meta">{copy.guidanceNote}</p>
        <ul>
          {service.documents.map((item) => (
            <li key={item.mr}>{tx(item, locale)}</li>
          ))}
        </ul>
      </section>
      {service.charter ? <CharterTable service={service} locale={locale} /> : null}
      {service.notes?.map((note) => (
        <p key={note.mr}>{tx(note, locale)}</p>
      ))}
      {service.id === "birth-certificate" || service.id === "death-certificate" ? (
        <p>
          <ExternalAnchor href={SITE.crs}>
            {locale === "en" ? "Civil Registration System" : "सिव्हिल रजिस्ट्रेशन सिस्टम"}
            <span className="visually-hidden"> ({copy.external})</span>
          </ExternalAnchor>
        </p>
      ) : null}
      {!service.charter && service.id === "local-certificates" ? (
        <ul>
          {service.otherItems.map((item) => (
            <li key={item.mr}>{tx(item, locale)} — {copy.pending}</li>
          ))}
        </ul>
      ) : null}
      {service.showPortal ? (
        <p className="actions">
          <ExternalAnchor className="btn" href={SITE.portal}>
            {copy.applyPortal}
            <span className="visually-hidden"> ({copy.external})</span>
          </ExternalAnchor>
        </p>
      ) : null}
    </article>
  );
}

function CharterTable({ service, locale }: { service: Service; locale: Locale }) {
  const row = service.charter;
  if (!row) return null;
  const en = locale === "en";
  const labels = en
    ? ["Time", "Designated officer", "First appeal", "Second appeal", "Fee", "Where"]
    : ["मुदत", "नियुक्त अधिकारी", "पहिले अपील", "दुसरे अपील", "शुल्क", "कुठे"];
  const values = [row.time, row.officer, row.firstAppeal, row.secondAppeal, row.fee, row.where];
  const chain = [
    { role: en ? "1. Designated officer" : "१. नियुक्त अधिकारी", who: tx(row.officer, locale) },
    { role: en ? "2. First appeal" : "२. पहिले अपील अधिकारी", who: tx(row.firstAppeal, locale) },
    { role: en ? "3. Second appeal" : "३. दुसरे अपील अधिकारी", who: tx(row.secondAppeal, locale) },
  ];
  return (
    <div className="stack">
      <ol className="appeal-flow" aria-label={en ? "Officer and appeal chain" : "अधिकारी व अपील साखळी"}>
        {chain.map((step) => (
          <li key={step.role} className="appeal-node">
            <small>{step.role}</small>
            <strong>{step.who}</strong>
          </li>
        ))}
      </ol>
      <div className="table-wrap">
        <table className="fact-table">
          <caption>{en ? "State service charter" : "राज्य सेवा सनद"}</caption>
          <tbody>
            {labels.map((label, index) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{tx(values[index], locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ServicePlaceholder({ service, locale }: { service: Service; locale: Locale }) {
  const copy = ui(locale);
  return (
    <article className="stack band-mint">
      <h1>{tx(service.title, locale)}</h1>
      {service.otherItems.length ? <p className="pending-note">{copy.otherIntro}</p> : <EmptyNote kind="generic">{copy.otherIntro}</EmptyNote>}
      <ul className="card-grid">
        {service.otherItems.map((item) => (
          <li className="card" key={item.mr}>
            <h2>{tx(item, locale)}</h2>
            <p>{copy.notConfirmed}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export async function NoticesPage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const meetings = upcomingMeetings();
  const notices = currentNotices();
  const resolutions = publishedResolutions();
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs locale={locale} items={[{ href: "/", label: "मुखपृष्ठ" }, { label: "सूचना व ग्रामसभा" }]} />
        <h1>{locale === "en" ? "Notices and Gram Sabha" : "सूचना व ग्रामसभा"}</h1>
        <p className="actions"><a className="btn secondary" href={localeHref(locale, "/notices/archive")}>{copy.archiveLink}</a></p>
        <section>
          <h2>{copy.gramSabha}</h2>
          {meetings.length ? (
            <div className="card-grid">{meetings.map((notice) => <NoticeCard key={notice.id} notice={notice} locale={locale} />)}</div>
          ) : <EmptyNote kind="generic">{copy.noMeeting}</EmptyNote>}
        </section>
        <section className="band-water">
          <h2>{copy.noticesHeading}</h2>
          {notices.length ? (
            <div className="card-grid">{notices.map((notice) => <NoticeCard key={notice.id} notice={notice} locale={locale} />)}</div>
          ) : <EmptyNote kind="notice">{copy.noCurrentNotices}</EmptyNote>}
        </section>
        <section id="regional">
          <h2>{locale === "en" ? "Regional records" : "प्रादेशिक नोंदी"}</h2>
          {regionalNews().length ? (
            <div className="card-grid">
              {regionalNews().map((notice) => (
                <article className="card" key={notice.id}>
                  <h3>{tx(notice.title, locale)}</h3>
                  <p className="meta">{notice.sourceNote ? tx(notice.sourceNote, locale) : formatDate(notice.publishedOn, locale)}</p>
                  <p>{tx(notice.summary, locale)}</p>
                  <p className="actions">
                    <a className="btn" href={localeHref(locale, `/notices/${notice.id}`)}>{copy.view}</a>
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyNote kind="notice">
              {locale === "en"
                ? "Approved Gram Panchayat notices appear in the list above. For a current notice, ask at the Gram Panchayat office."
                : "मंजूर ग्रामपंचायत सूचना वरील यादीत दिसतील. ताजी सूचना ग्रामपंचायत कार्यालयात विचारा."}
            </EmptyNote>
          )}
        </section>
        <section>
          <h2>{copy.resolutions}</h2>
          {resolutions.length ? (
            <div className="card-grid">{resolutions.map((notice) => <NoticeCard key={notice.id} notice={notice} locale={locale} />)}</div>
          ) : <EmptyNote kind="generic">{copy.noResolutions}</EmptyNote>}
        </section>
        <UpdatedLine locale={locale} iso="2026-12-16" />
      </div>
    </div>
  );
}

function NoticeCard({ notice, locale }: { notice: Notice; locale: Locale }) {
  const copy = ui(locale);
  return (
    <article className="card">
      <h3>{tx(notice.title, locale)}</h3>
      <p className="meta">{copy.publicationDate}: {formatDate(notice.publishedOn, locale)}</p>
      <p>{tx(notice.summary, locale)}</p>
      <p className="actions">
        <a className="btn" href={localeHref(locale, `/notices/${notice.id}`)}>{copy.view}</a>
      </p>
    </article>
  );
}

export async function ArchivePage() {
  const locale = await getLocale();
  const copy = ui(locale);
  const notices = archivedNotices();
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs
          locale={locale}
          items={[
            { href: "/", label: "मुखपृष्ठ" },
            { href: "/notices", label: "सूचना व ग्रामसभा" },
            { label: "जुनी सूचना संग्रह" },
          ]}
        />
        <h1>{copy.archiveTitle}</h1>
        <section className="band-mint">
          {notices.length ? (
            <div className="card-grid">{notices.map((notice) => <NoticeCard key={notice.id} notice={notice} locale={locale} />)}</div>
          ) : <EmptyNote kind="notice">{copy.noCurrentNotices}</EmptyNote>}
        </section>
        <UpdatedLine locale={locale} iso="2026-12-16" />
      </div>
    </div>
  );
}

export async function NoticeDetail({ slug }: { slug: string }) {
  const notice = getNotice(slug);
  if (!notice || notice.channel === "regional" || !isApprovedPublic(notice, ["published", "archived"])) notFound();
  const locale = await getLocale();
  const copy = ui(locale);
  const related = getNotices()
    .filter((item) => item.id !== notice.id && item.channel !== "regional" && isApprovedPublic(item, ["published", "archived"]))
    .slice(0, 3);
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs
          locale={locale}
          items={[
            { href: "/", label: "मुखपृष्ठ" },
            { href: "/notices", label: "सूचना व ग्रामसभा" },
            { label: tx(notice.title, locale) },
          ]}
        />
        <section className="band-water">
          <NoticeArticle notice={notice} locale={locale} />
        </section>
        <Related
          locale={locale}
          links={[
            ...related.map((item) => ({ href: `/notices/${item.id}`, label: tx(item.title, locale) })),
            { href: "/notices/archive", label: copy.archiveLink },
            { href: "/contact", label: locale === "en" ? "Contact" : "संपर्क" },
          ]}
        />
        <UpdatedLine locale={locale} iso={notice.updatedAt} />
      </div>
    </div>
  );
}

export function NoticeArticle({ notice, locale }: { notice: Notice; locale: Locale }) {
  const copy = ui(locale);
  const time = locale === "en" && notice.timeEn ? notice.timeEn : notice.time;
  return (
    <article className="stack">
      <h1>{tx(notice.title, locale)}</h1>
      <EnglishNote locale={locale} missing={englishMissing(notice.title)} />
      <dl>
        <div>
          <dt>{copy.publicationDate}</dt>
          <dd>{notice.sourceNote ? tx(notice.sourceNote, locale) : formatDate(notice.publishedOn, locale)}</dd>
        </div>
        {notice.meetingDate ? (
          <div>
            <dt>{copy.meetingDate}</dt>
            <dd>{formatDate(notice.meetingDate, locale)}</dd>
          </div>
        ) : null}
        {time ? (
          <div>
            <dt>{copy.time}</dt>
            <dd>{notice.timeIsSample ? copy.pending : time}</dd>
          </div>
        ) : null}
        {tx(notice.venue, locale) ? (
          <div>
            <dt>{copy.venue}</dt>
            <dd>{notice.venueIsSample ? copy.pending : tx(notice.venue, locale)}</dd>
          </div>
        ) : null}
        {notice.deadline ? (
          <div>
            <dt>{copy.deadline}</dt>
            <dd>{formatDate(notice.deadline, locale)}</dd>
          </div>
        ) : null}
        {tx(notice.location, locale) ? (
          <div>
            <dt>{copy.location}</dt>
            <dd>{tx(notice.location, locale)}</dd>
          </div>
        ) : null}
        <div>
          <dt>{copy.approverPending.split(":")[0]}</dt>
          <dd>{namedApprover(notice.approver) || copy.pending}</dd>
        </div>
      </dl>
      {paragraphs(tx(notice.body, locale) || tx(notice.summary, locale)).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {notice.agenda.length ? (
        <section>
          <h2>{copy.agenda}</h2>
          <ul>
            {notice.agenda.map((item) => (
              <li key={item.mr || item.en}>{tx(item, locale)}</li>
            ))}
          </ul>
        </section>
      ) : null}
      <FileActions locale={locale} filePath={notice.filePath} />
    </article>
  );
}

function FileActions({ locale, filePath }: { locale: Locale; filePath: string }) {
  const copy = ui(locale);
  if (!filePath) return null;
  const size = fileSizeLabel(filePath);
  if (!size) return <p className="pending-note">{copy.fileMissing}</p>;
  return (
    <p className="actions">
      <a className="btn secondary" href={filePath} target="_blank" rel="noopener noreferrer">{copy.view}</a>
      <a className="btn" href={filePath} download>{copy.download}</a>
      <span className="meta">{size}</span>
    </p>
  );
}

export async function WorksPage({ status }: { status: string }) {
  const locale = await getLocale();
  const copy = ui(locale);
  const allowed: WorkStatus[] = ["planned", "ongoing", "complete"];
  const selected = allowed.includes(status as WorkStatus) ? (status as WorkStatus) : "";
  const works = publicWorks().filter((work) => (selected ? work.workStatus === selected : true));
  const filters: { href: string; label: string; current: boolean }[] = [
    { href: "/works", label: copy.all, current: selected === "" },
    { href: "/works?status=planned", label: copy.statusPlanned, current: selected === "planned" },
    { href: "/works?status=ongoing", label: copy.statusOngoing, current: selected === "ongoing" },
    { href: "/works?status=complete", label: copy.statusComplete, current: selected === "complete" },
  ];
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs locale={locale} items={[{ href: "/", label: "मुखपृष्ठ" }, { label: "विकास कामे" }]} />
        <h1>{copy.worksHeading}</h1>
        <p>{copy.worksIntro}</p>
        <section className="stack band-water" aria-labelledby="press-works">
          <h2 id="press-works">{locale === "en" ? "Photographs from the newspapers" : "वर्तमानपत्रातील छायाचित्रे"}</h2>
          <p>
            {locale === "en"
              ? "These pictures are press records. They are not rows in the works list below."
              : "ही छायाचित्रे वर्तमानपत्र नोंदी आहेत. खालील कामांच्या यादीतील नोंदी नाहीत."}
          </p>
          <p className="section-note">
            {locale === "en"
              ? "These are newspaper photographs, not official Gram Panchayat photographs."
              : "ही वर्तमानपत्राची छायाचित्रे आहेत, ग्रामपंचायतीची अधिकृत छायाचित्रे नाहीत."}
          </p>
          <div className="band two">
            {PRESS_PHOTOS.filter((photo) => photo.cardId !== "press-drip").map((photo) => (
              <MediaFigure
                key={photo.id}
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={tx(photo.alt, locale)}
                caption={withoutRepeatedPhotoCaveat(tx(photo.caption, locale))}
                sizes="(min-width: 800px) 560px, 100vw"
                cutout
              />
            ))}
          </div>
        </section>
        <p>
          <a href={localeHref(locale, "/village/story")}>
            {locale === "en" ? "Village water story" : "गावाची पाणी कहाणी"}
          </a>
          {locale === "en"
            ? " — press and film records of water work. They are not approved development-work entries."
            : " — पाण्याच्या कामाच्या बातमी आणि चित्रपट नोंदी. त्या मंजूर विकास कामांच्या नोंदी नाहीत."}
        </p>
        <nav className="filters" aria-label={copy.filterStatus}>
          {filters.map((filter) => (
            <a key={filter.href} href={localeHref(locale, filter.href)} aria-current={filter.current ? "true" : undefined}>
              {filter.label}
            </a>
          ))}
        </nav>
        <section className="card" id="gpdp">
          <h2>{tx(PROFILE_BLOCKS.find((block) => block.id === "gpdp")!.title, locale)}</h2>
          <p>{tx(PROFILE_BLOCKS.find((block) => block.id === "gpdp")!.body, locale)}</p>
        </section>
        <section className="card" id="mgnrega">
          <h2>{tx(PROFILE_BLOCKS.find((block) => block.id === "mgnrega")!.title, locale)}</h2>
          <p>{tx(PROFILE_BLOCKS.find((block) => block.id === "mgnrega")!.body, locale)}</p>
        </section>
        <section className="card" id="brief-works">
          <h2>{tx(BRIEF_WORKS.title, locale)}</h2>
          <BriefWorksLedger locale={locale} />
          <p>{tx(BRIEF_WORKS.body, locale)}</p>
          <p className="meta">{locale === "en" ? "Source" : "स्रोत"}: {tx(BRIEF_SOURCE, locale)}</p>
        </section>
        {works.length ? (
          <div className="card-grid three">
            {works.map((work) => <WorkCard key={work.id} work={work} locale={locale} />)}
          </div>
        ) : <EmptyNote kind="work">{copy.noWorks}</EmptyNote>}
        <UpdatedLine locale={locale} iso="2026-12-29" />
      </div>
    </div>
  );
}

function WorkCard({ work, locale }: { work: Work; locale: Locale }) {
  const copy = ui(locale);
  return (
    <article className="card">
      <h3>{tx(work.title, locale)}</h3>
      <p>{copy.location}: {tx(work.location, locale)}</p>
      <p className={workStatusClass(work)}>{work.displayStatus ? tx(work.displayStatus, locale) : workStatusLabel(work.workStatus, locale)}</p>
      <p className="meta">{copy.lastUpdate}: {formatDate(work.updatedAt, locale)}</p>
      <p className="actions">
        <a className="btn" href={localeHref(locale, `/works/${work.id}`)}>{copy.view}</a>
      </p>
    </article>
  );
}

export async function WorkDetail({ slug }: { slug: string }) {
  const work = getWork(slug);
  if (!work || !isApprovedPublic(work, ["published"])) notFound();
  const locale = await getLocale();
  const related = publicWorks().filter((item) => item.id !== work.id).slice(0, 2);
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs
          locale={locale}
          items={[
            { href: "/", label: "मुखपृष्ठ" },
            { href: "/works", label: "विकास कामे" },
            { label: tx(work.title, locale) },
          ]}
        />
        <section className="band-mint">
          <WorkArticle work={work} locale={locale} />
        </section>
        <Related
          locale={locale}
          links={[
            ...related.map((item) => ({ href: `/works/${item.id}`, label: tx(item.title, locale) })),
            { href: "/works", label: locale === "en" ? "All works" : "सर्व विकास कामे" },
            { href: "/contact", label: locale === "en" ? "Contact" : "संपर्क" },
          ]}
        />
        <UpdatedLine locale={locale} iso={work.updatedAt} />
      </div>
    </div>
  );
}

export function WorkArticle({ work, locale }: { work: Work; locale: Locale }) {
  const copy = ui(locale);
  return (
    <article className="stack">
      <h1>{tx(work.title, locale)}</h1>
      <EnglishNote locale={locale} missing={englishMissing(work.title)} />
      <div className="photo-frame">
        {work.photoPath ? (
          <Image src={work.photoPath} alt={tx(work.title, locale)} width={960} height={540} />
        ) : (
          <p>{locale === "en" ? "No photograph is attached." : "छायाचित्र जोडलेले नाही."}</p>
        )}
      </div>
      <dl>
        <div>
          <dt>{copy.location}</dt>
          <dd>{tx(work.location, locale) || copy.pending}</dd>
        </div>
        <div>
          <dt>{copy.filterStatus}</dt>
          <dd className={workStatusClass(work)}>{work.displayStatus ? tx(work.displayStatus, locale) : workStatusLabel(work.workStatus, locale)}</dd>
        </div>
        <div>
          <dt>{copy.progress}</dt>
          <dd>{tx(work.progressNote, locale)}</dd>
        </div>
        {work.approvedCost.trim() ? (
          <div>
            <dt>{locale === "en" ? "Approved cost" : "मंजूर खर्च"}</dt>
            <dd>{work.approvedCost}</dd>
          </div>
        ) : null}
        <div>
          <dt>{copy.lastUpdate}</dt>
          <dd>{formatDate(work.updatedAt, locale)}</dd>
        </div>
        <div>
          <dt>{locale === "en" ? "Approver" : "मंजुरी नाव"}</dt>
          <dd>{namedApprover(work.approver) || copy.pending}</dd>
        </div>
      </dl>
      {paragraphs(tx(work.body, locale)).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </article>
  );
}

export async function DocumentsPage({ category }: { category: string }) {
  const locale = await getLocale();
  const copy = ui(locale);
  const selected = DOC_CATEGORIES.includes(category as DocCategory) ? (category as DocCategory) : "";
  const documents = publicDocuments().filter((document) => (selected ? document.category === selected : true));
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs locale={locale} items={[{ href: "/", label: "मुखपृष्ठ" }, { label: "दस्तऐवज" }]} />
        <h1>{locale === "en" ? "Documents" : "दस्तऐवज"}</h1>
        <p>{copy.documentsIntro}</p>
        <nav className="filters" aria-label={copy.filterType}>
          <a href={localeHref(locale, "/documents")} aria-current={selected === "" ? "true" : undefined}>{copy.all}</a>
          {DOC_CATEGORIES.map((item) => (
            <a key={item} href={localeHref(locale, `/documents?category=${item}`)} aria-current={selected === item ? "true" : undefined}>
              {docCategoryLabel(item, locale)}
            </a>
          ))}
        </nav>
        {selected ? (
          <section className="band-mint" aria-label={docCategoryLabel(selected, locale)}>
            {documents.length ? (
              <div className="card-grid">{documents.map((document) => <DocumentCard key={document.id} document={document} locale={locale} />)}</div>
            ) : <EmptyNote kind="generic">{copy.emptyCategory}</EmptyNote>}
          </section>
        ) : (
          DOC_CATEGORIES.map((item, index) => {
            const group = publicDocuments().filter((document) => document.category === item);
            return (
              <section key={item} className={index === 1 ? "band-water" : undefined}>
                <h2>{docCategoryLabel(item, locale)}</h2>
                {group.length ? (
                  <div className="card-grid">{group.map((document) => <DocumentCard key={document.id} document={document} locale={locale} />)}</div>
                ) : <EmptyNote kind="generic">{copy.emptyCategory}</EmptyNote>}
              </section>
            );
          })
        )}
        <UpdatedLine locale={locale} iso="2026-12-16" />
      </div>
    </div>
  );
}

function DocumentCard({ document, locale }: { document: DocRecord; locale: Locale }) {
  const copy = ui(locale);
  const size = document.filePath ? fileSizeLabel(document.filePath) : undefined;
  return (
    <article className="card">
      <h3>{tx(document.title, locale)}</h3>
      <p className="meta">
        {docCategoryLabel(document.category, locale)} · {formatDate(document.publishedOn, locale)}
        {size ? ` · ${size}` : ""}
      </p>
      <p>{tx(document.summary, locale)}</p>
      <p className="actions">
        <a className="btn" href={localeHref(locale, `/documents/${document.id}`)}>{copy.view}</a>
      </p>
    </article>
  );
}

export async function DocumentDetail({ slug }: { slug: string }) {
  const document = getDocument(slug);
  if (!document || !isApprovedPublic(document, ["published"])) notFound();
  const locale = await getLocale();
  const related = publicDocuments().filter((item) => item.id !== document.id).slice(0, 2);
  return (
    <div className="page">
      <div className="wrap stack">
        <Breadcrumbs
          locale={locale}
          items={[
            { href: "/", label: "मुखपृष्ठ" },
            { href: "/documents", label: "दस्तऐवज" },
            { label: tx(document.title, locale) },
          ]}
        />
        <section className="band-water">
          <DocumentArticle document={document} locale={locale} />
        </section>
        <Related
          locale={locale}
          links={[
            ...related.map((item) => ({ href: `/documents/${item.id}`, label: tx(item.title, locale) })),
            { href: "/services", label: locale === "en" ? "Citizen Services" : "नागरिक सेवा" },
            { href: "/contact", label: locale === "en" ? "Contact" : "संपर्क" },
          ]}
        />
        <UpdatedLine locale={locale} iso={document.updatedAt} />
      </div>
    </div>
  );
}

export function DocumentArticle({ document, locale }: { document: DocRecord; locale: Locale }) {
  const copy = ui(locale);
  const language = document.language === "en" ? copy.langEn : document.language === "both" ? copy.langBoth : copy.langMr;
  const size = document.filePath ? fileSizeLabel(document.filePath) : undefined;
  return (
    <article className="stack">
      <h1>{tx(document.title, locale)}</h1>
      <EnglishNote locale={locale} missing={englishMissing(document.title)} />
      <dl>
        <div>
          <dt>{copy.filterType}</dt>
          <dd>{docCategoryLabel(document.category, locale)}</dd>
        </div>
        <div>
          <dt>{copy.publicationDate}</dt>
          <dd>{formatDate(document.publishedOn, locale)}</dd>
        </div>
        <div>
          <dt>{copy.languageLabel}</dt>
          <dd>{language}</dd>
        </div>
        {size ? (
          <div>
            <dt>{locale === "en" ? "File size" : "फाइल आकार"}</dt>
            <dd>{size}</dd>
          </div>
        ) : null}
        <div>
          <dt>{locale === "en" ? "Approver" : "मंजुरी नाव"}</dt>
          <dd>{namedApprover(document.approver) || copy.pending}</dd>
        </div>
      </dl>
      {paragraphs(tx(document.body, locale) || tx(document.summary, locale)).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <FileActions locale={locale} filePath={document.filePath} />
    </article>
  );
}
