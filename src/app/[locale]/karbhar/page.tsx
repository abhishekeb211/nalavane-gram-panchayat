import type { Metadata } from "next";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { buildAlternates, isLocale, localePath, pickText, type Locale } from "@/i18n/config";
import { formatDate, formatDigits } from "@/i18n/format";
import {
  getDictionary,
  getFinance,
  getNotices,
  getPanchayat,
  getRti,
  getTransparency,
  getWorks,
} from "@/data/loaders";
import { StatusPill } from "@/components/ui/StatusPill";
import { PendingPanel } from "@/components/ui/PendingPanel";
import { SourceChip } from "@/components/ui/SourceChip";
import { ExternalAction } from "@/components/ui/ExternalAction";
import { OfficeBoardsViewer } from "@/components/karbhar/OfficeBoardsViewer";
import { SpeakButton } from "@/components/ui/SpeakButton";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  return { title: dict.karbhar.title, description: dict.karbhar.subtitle, alternates: buildAlternates(lang, "/karbhar") };
}

export default async function KarbharPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const tr = getTransparency();
  const panchayat = getPanchayat();
  const works = getWorks();
  const finance = getFinance();
  const notices = getNotices();
  const rti = getRti();

  const jumpLinks = [
    { href: "#transparency", label: dict.karbhar.secTransparency },
    { href: "#panchayat", label: dict.karbhar.secPanchayat },
    { href: "#works", label: dict.karbhar.secWorks },
    { href: "#finance", label: dict.karbhar.secFinance },
    { href: "#notices", label: dict.karbhar.secNotices },
    { href: "#rti", label: dict.karbhar.secRti },
  ];

  return (
    <div className="sm-container space-y-14 py-10">
      <header className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <h1 className="font-display text-4xl text-[#0F172A] sm:text-5xl">{dict.karbhar.title}</h1>
            <p className="text-base text-[#334155] sm:text-lg">{dict.karbhar.subtitle}</p>
          </div>
          <SpeakButton
            lang={lang}
            text={`${dict.karbhar.title}. ${dict.karbhar.subtitle}`}
            listenLabel={dict.speak.listen}
            stopLabel={dict.speak.stop}
          />
        </div>

        {/* Bright sticky section pill nav */}
        <nav className="flex flex-wrap gap-2 rounded-full border border-[#CBD5E1] bg-[#F1F5F9] p-1.5">
          {jumpLinks.map((j) => (
            <a
              key={j.href}
              href={j.href}
              className="inline-flex min-h-[38px] items-center rounded-full border border-[#E2E8F0] bg-white px-4 text-xs font-bold text-[#0F172A] shadow-sm transition hover:border-[#047857] hover:bg-[#047857] hover:text-white"
            >
              {j.label}
            </a>
          ))}
        </nav>
      </header>

      {/* 1. GR 1.4 Transparency Matrix (numeric serials formatted strictly per locale!) */}
      <section id="transparency" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 rounded-[22px] border border-[#A7F3D0] bg-gradient-to-r from-[#ECFDF5] via-[#F0FDF4] to-[#E0F2FE] p-6 text-[#0F172A] shadow-sm">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#065F46]">
              <ShieldCheck className="h-4 w-4 text-[#047857]" aria-hidden="true" />
              <span>{dict.karbhar.secTransparency}</span>
            </div>
            <p className="text-sm font-medium text-[#334155]">{dict.karbhar.grBanner}</p>
          </div>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tr.items.map((item) => (
            <li key={item.id}>
              <a
                href={localePath(lang, item.href)}
                className="sm-card flex h-full flex-col justify-between gap-4 p-5 transition hover:-translate-y-0.5 hover:border-[#047857]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="tabular-nums font-display text-2xl text-[#047857]">
                      {formatDigits(item.serial, lang)}
                    </span>
                    <StatusPill kind={item.status} dict={dict} />
                  </div>
                  <h2 className="font-display text-xl text-[#0F172A]">{pickText(item.title, lang)}</h2>
                  <p className="text-xs leading-relaxed text-[#334155]">{pickText(item.note, lang)}</p>
                </div>
                <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs font-semibold text-[#334155]">
                  <span>
                    {dict.karbhar.updated}:{" "}
                    {item.lastUpdated ? formatDate(item.lastUpdated, lang) : dict.karbhar.notPublished}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Panchayat & Corrected 1956 Office Boards Split Viewer */}
      <section id="panchayat" className="scroll-mt-24 space-y-8">
        <div className="space-y-3">
          <h2 className="font-display text-3xl text-[#0F172A]">{dict.karbhar.officialsTitle}</h2>
          {panchayat.currentOfficials.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {panchayat.currentOfficials.map((o, idx) => (
                <li key={idx} className="sm-card p-5">
                  <div className="text-xs font-bold text-[#047857]">{pickText(o.role, lang)}</div>
                  <div className="mt-1 text-lg font-bold text-[#0F172A]">{pickText(o.name, lang)}</div>
                </li>
              ))}
            </ul>
          ) : (
            <PendingPanel lang={lang} dict={dict} />
          )}
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#0F172A]">{dict.karbhar.committeesTitle}</h3>
          <ul className="grid gap-4 md:grid-cols-2">
            {panchayat.committees.map((c) => (
              <li key={c.id} className="sm-card space-y-2 p-5">
                <StatusPill kind={c.status} dict={dict} />
                <div className="text-base font-bold text-[#0F172A]">{pickText(c.name, lang)}</div>
                <p className="text-xs text-[#334155]">{pickText(c.note, lang)}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-2xl text-[#0F172A]">{dict.karbhar.boardsTitle}</h3>
          <OfficeBoardsViewer
            lang={lang}
            dict={dict}
            image={panchayat.officeBoards.image}
            note={panchayat.officeBoards.note}
            sarpanchTerms={panchayat.officeBoards.sarpanchTerms}
            gramSevakTerms={panchayat.officeBoards.gramSevakTerms}
          />
        </div>
      </section>

      {/* 3. Development Works */}
      <section id="works" className="scroll-mt-24 space-y-5">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.karbhar.secWorks}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {works.items.map((w) => (
            <article key={w.id} className="sm-card flex flex-col justify-between gap-4 p-6 transition hover:border-[#047857]">
              <div className="space-y-2">
                <StatusPill kind={w.workStatus} dict={dict} label={pickText(w.displayStatus, lang)} />
                <h3 className="text-lg font-bold text-[#0F172A]">{pickText(w.title, lang)}</h3>
                <p className="text-sm text-[#334155]">{pickText(w.summary, lang)}</p>
              </div>
              <a
                href={localePath(lang, `/karbhar/works/${w.id}`)}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#047857] hover:underline"
              >
                <span>{dict.site.readMore}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
          {works.briefHighlights.map((bh) => (
            <div key={bh.id} className="sm-card flex flex-col justify-between gap-2 p-5">
              <div>
                <StatusPill kind={bh.status} dict={dict} />
                <div className="mt-2 font-bold text-[#0F172A]">{pickText(bh.title, lang)}</div>
              </div>
              <SourceChip text={pickText(bh.source, lang)} dict={dict} />
            </div>
          ))}
        </div>
        <div className="sm-card space-y-2 border-l-4 border-l-[#10B981] p-5 text-sm text-[#334155]">
          <h3 className="font-bold text-[#0F172A]">{dict.karbhar.worksMgnrega}</h3>
          <p>{pickText(works.mgnregaNote.body, lang)}</p>
        </div>
      </section>

      {/* 4. Finance & Tax */}
      <section id="finance" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl text-[#0F172A]">{dict.karbhar.secFinance}</h2>
          <ExternalAction href={finance.eGramSwarajUrl} srHint={dict.site.external} className="rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-bold text-[#0F172A] shadow-sm hover:border-[#047857] hover:bg-[#ECFDF5] hover:text-[#065F46]">
            {dict.karbhar.egramCta}
          </ExternalAction>
        </div>

        <PendingPanel lang={lang} dict={dict} title={dict.karbhar.financeMonthly} />

        <div className="grid gap-4 md:grid-cols-3">
          {finance.welfareAllocations.map((w, idx) => {
            const barColors = [
              "from-[#10B981] to-[#047857]",
              "from-[#0EA5E9] to-[#0369A1]",
              "from-[#F59E0B] to-[#C2410C]",
            ];
            return (
              <div key={w.id} className="sm-card space-y-2.5 p-5">
                <div className="flex items-end justify-between gap-2">
                  <div className="tabular-nums font-display text-4xl text-[#047857]">
                    {formatDigits(w.pct, lang)}%
                  </div>
                  <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[10px] font-bold text-[#065F46]">
                    {lang === "mr" ? "राखीव निधी" : "Reserved"}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${barColors[idx % barColors.length]}`}
                    style={{ width: `${Math.min(100, Math.max(8, Number(w.pct) * 3))}%` }}
                  />
                </div>
                <h3 className="text-sm font-bold text-[#0F172A]">{pickText(w.title, lang)}</h3>
                <p className="text-xs text-[#334155]">{pickText(w.rule, lang)}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Notices, Gram Sabha & Separated Regional Press */}
      <section id="notices" className="scroll-mt-24 space-y-5">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.karbhar.secNotices}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <PendingPanel lang={lang} dict={dict} title={dict.karbhar.officialNotices} showContact={false} />
          <PendingPanel lang={lang} dict={dict} title={dict.karbhar.nextSabha} showContact={false} />
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-xl font-bold text-[#0F172A]">{dict.karbhar.regionalPress}</h3>
          <p className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] px-4 py-2.5 text-xs font-semibold text-[#9A3412]">
            {dict.karbhar.regionalWarn}
          </p>
          <ul className="grid gap-4 md:grid-cols-2">
            {notices.regionalPress.map((n) => (
              <li key={n.id} className="sm-card flex flex-col justify-between gap-3 p-5">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-[#334155]">
                    {formatDate(n.publishedOn || null, lang)}
                  </div>
                  <h4 className="text-base font-bold text-[#0F172A]">{pickText(n.title, lang)}</h4>
                  <p className="text-xs text-[#334155]">{pickText(n.summary, lang)}</p>
                </div>
                <div className="space-y-1.5">
                  <SourceChip text={pickText(n.sourceNote, lang)} dict={dict} />
                  <a href={localePath(lang, `/karbhar/notices/${n.id}`)} className="inline-flex items-center gap-1 text-xs font-bold text-[#047857] hover:underline">
                    <span>{dict.site.readMore}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. RTI Act 2005 */}
      <section id="rti" className="scroll-mt-24 space-y-5">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.karbhar.secRti}</h2>
        <div className="sm-card space-y-2 p-6 text-sm text-[#334155]">
          <h3 className="font-bold text-[#0F172A]">{dict.karbhar.rtiHow}</h3>
          <p>{pickText(rti.actInfo, lang)}</p>
          <p className="text-xs">{pickText(rti.feeNote, lang)}</p>
        </div>

        <PendingPanel lang={lang} dict={dict} title={dict.karbhar.rtiOfficers} />

        <div className="sm-card overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b-2 border-[#10B981] bg-[#ECFDF5] text-[#0F172A]">
              <tr>
                <th className="px-4 py-3 font-bold">{dict.karbhar.colSection}</th>
                <th className="px-4 py-3 font-bold">{dict.karbhar.colTopic}</th>
                <th className="px-4 py-3 font-bold">{dict.karbhar.colStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {rti.disclosures.map((d) => (
                <tr key={d.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-[#0F172A]">{d.section}</td>
                  <td className="px-4 py-3">
                    <a href={localePath(lang, d.href)} className="font-semibold text-[#047857] hover:underline">
                      {pickText(d.title, lang)}
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <StatusPill kind={d.status} dict={dict} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
