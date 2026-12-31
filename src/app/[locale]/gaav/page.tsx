import Image from "next/image";
import type { Metadata } from "next";
import { buildAlternates, isLocale, localePath, pickText, type Locale } from "@/i18n/config";
import { formatDigits, formatNumber } from "@/i18n/format";
import { getDictionary, getFacilities, getGallery, getTourism, getVillage } from "@/data/loaders";
import { SourceChip } from "@/components/ui/SourceChip";
import { CompassExplorer, MasonryGallery } from "@/components/gaav/GaavInteractive";
import { SpeakButton } from "@/components/ui/SpeakButton";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  return { title: dict.gaav.title, description: dict.gaav.subtitle, alternates: buildAlternates(lang, "/gaav") };
}

export default async function GaavPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const v = getVillage();
  const fac = getFacilities();
  const tourism = getTourism();
  const gallery = getGallery();

  const landColors: Record<string, string> = {
    sown: "bg-[#059669]",
    forest: "bg-[#0284C7]",
    nonAgri: "bg-[#EA580C]",
    waste: "bg-[#D97706]",
  };

  return (
    <div className="sm-container space-y-14 py-10">
      <header className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <h1 className="font-display text-4xl text-[#0F172A] sm:text-5xl">{dict.gaav.title}</h1>
            <p className="text-base text-[#334155] sm:text-lg">{dict.gaav.subtitle}</p>
          </div>
          <SpeakButton
            lang={lang}
            text={`${dict.gaav.title}. ${dict.gaav.subtitle}`}
            listenLabel={dict.speak.listen}
            stopLabel={dict.speak.stop}
          />
        </div>
        <nav className="flex flex-wrap gap-2 rounded-full border border-[#CBD5E1] bg-[#F1F5F9] p-1.5">
          {[
            { href: "#profile", label: dict.gaav.secProfile },
            { href: "#compare", label: dict.gaav.secCompare },
            { href: "#neighbours", label: dict.gaav.secNeighbours },
            { href: "#facilities", label: dict.gaav.secFacilities },
            { href: "#heritage", label: dict.gaav.secHeritage },
            { href: "#gallery", label: dict.gaav.secGallery },
            { href: localePath(lang, "/gaav/agriculture"), label: lang === "mr" ? "शेती व ठिबक सिंचन" : "Agriculture" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-[38px] items-center rounded-full border border-[#E2E8F0] bg-white px-4 text-xs font-bold text-[#0F172A] shadow-sm transition hover:border-[#047857] hover:bg-[#047857] hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Profile & Land Use */}
      <section id="profile" className="scroll-mt-24 space-y-6">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.gaav.codesTitle}</h2>
        <div className="sm-card overflow-hidden">
          <dl className="grid divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-y-0">
            {v.codes.map((c, idx) => (
              <div key={idx} className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] px-5 py-3.5 text-sm">
                <dt className="text-[#334155]">{pickText(c.label, lang)}</dt>
                <dd className="tabular-nums font-bold text-[#0F172A]">{formatDigits(c.value, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="sm-card space-y-4 p-6">
          <h3 className="font-display text-2xl text-[#0F172A]">{dict.gaav.landUseTitle}</h3>
          <div className="flex h-8 w-full gap-1 overflow-hidden rounded-full bg-[#F1F5F9] p-1">
            {v.landUse.map((s) => (
              <div
                key={s.id}
                className={`rounded-full ${landColors[s.id] ?? "bg-[#059669]"}`}
                style={{ width: `${s.pct}%` }}
              />
            ))}
          </div>
          <ul className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
            {v.landUse.map((s) => (
              <li key={s.id} className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${landColors[s.id] ?? "bg-[#059669]"}`} />
                <div>
                  <div className="font-bold text-[#0F172A]">{pickText(s.label, lang)}</div>
                  <div className="tabular-nums text-[#334155]">
                    {formatDigits(s.ha.toLocaleString("en-IN"), lang)} {lang === "mr" ? "हे." : "ha"} ({formatDigits(s.pct, lang)}%)
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-2xl text-[#0F172A]">{dict.gaav.hamletsTitle}</h3>
          <ul className="flex flex-wrap gap-2">
            {v.hamlets18.map((h, i) => (
              <li key={i} className="rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm">
                {pickText(h, lang)}
              </li>
            ))}
          </ul>
          <p className="text-xs font-bold text-[#047857]">
            {lang === "mr"
              ? `पायाभूत यादी: ${formatNumber(v.householdBaseline.total, lang)} कुटुंबे (APL ${formatNumber(v.householdBaseline.apl, lang)} · BPL ${formatNumber(v.householdBaseline.bpl, lang)})`
              : `Baseline: ${v.householdBaseline.total} households (APL ${v.householdBaseline.apl} · BPL ${v.householdBaseline.bpl})`}
          </p>
        </div>
      </section>

      {/* Census vs Brief Comparator */}
      <section id="compare" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.gaav.compareTitle}</h2>
        <p className="text-sm text-[#334155]">{dict.gaav.compareIntro}</p>
        <div className="sm-card overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b-2 border-[#10B981] bg-[#ECFDF5] text-[#0F172A]">
              <tr>
                <th className="px-4 py-3 font-bold">{dict.gaav.colMetric}</th>
                <th className="px-4 py-3 font-bold">{dict.gaav.colOfficial}</th>
                <th className="px-4 py-3 font-bold">{dict.gaav.colBrief}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {v.conflicts.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 font-bold text-[#0F172A]">{pickText(row.metric, lang)}</td>
                  <td className="px-4 py-3 text-[#334155]">{pickText(row.official, lang)}</td>
                  <td className="px-4 py-3 text-[#334155]">{pickText(row.brief, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Neighbouring Villages Compass */}
      <section id="neighbours" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.gaav.neighboursTitle}</h2>
        <p className="text-sm text-[#334155]">{dict.gaav.neighboursHint}</p>
        <CompassExplorer lang={lang} dict={dict} places={v.neighbouringPlaces} />
      </section>

      {/* Facilities */}
      <section id="facilities" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.gaav.secFacilities}</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {fac.items.map((item) => (
            <li key={item.id} className="sm-card flex flex-col justify-between gap-3 p-5">
              <div className="space-y-1.5">
                <span className="inline-block rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-0.5 text-[11px] font-bold text-[#065F46]">
                  {pickText(item.category, lang)}
                </span>
                <h3 className="text-base font-bold text-[#0F172A]">{pickText(item.name, lang)}</h3>
                <p className="text-xs leading-relaxed text-[#334155]">{pickText(item.detail, lang)}</p>
              </div>
              <SourceChip text={pickText(item.source, lang)} dict={dict} />
            </li>
          ))}
        </ul>
      </section>

      {/* Heritage & Tourism (Strictly Split) */}
      <section id="heritage" className="scroll-mt-24 space-y-8">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.gaav.villageAttractions}</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {tourism.inNalavane.map((entry) => (
            <article key={entry.id} className="sm-card space-y-3 overflow-hidden p-5">
              {entry.image ? (
                <div className="relative h-52 w-full overflow-hidden rounded-2xl">
                  <Image src={entry.image} alt={pickText(entry.title, lang)} fill sizes="540px" className="object-cover object-top" />
                </div>
              ) : null}
              <h3 className="font-display text-2xl text-[#0F172A]">{pickText(entry.title, lang)}</h3>
              <p className="text-xs leading-relaxed text-[#334155]">{pickText(entry.body, lang)}</p>
              <SourceChip text={pickText(entry.source, lang)} dict={dict} />
            </article>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-2xl text-[#9A3412]">{dict.gaav.junnarAttractions}</h3>
          <p className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] px-4 py-2.5 text-xs font-bold text-[#9A3412]">
            {pickText(tourism.outsideNote, lang)}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {tourism.junnarImages.map((im) => (
              <figure key={im.src} className="sm-card overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image src={im.src} alt={pickText(im.alt, lang)} fill sizes="540px" className="object-cover" />
                </div>
                <figcaption className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs text-[#334155]">{pickText(im.alt, lang)}</figcaption>
              </figure>
            ))}
          </div>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tourism.nearbyJunnar.map((p) => (
              <li key={p.id} className="sm-card space-y-1.5 p-5">
                <h4 className="font-bold text-[#0F172A]">{pickText(p.title, lang)}</h4>
                <p className="text-xs leading-relaxed text-[#334155]">{pickText(p.body, lang)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Masonry Photo Archive */}
      <section id="gallery" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl text-[#0F172A]">{dict.gaav.secGallery}</h2>
        <MasonryGallery lang={lang} dict={dict} items={gallery.items} />
      </section>
    </div>
  );
}
