import { localePath, pickText, type Locale } from "@/i18n/config";
import { formatDate } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { getVillage } from "@/data/loaders";
import { NalavaneEmblem } from "../ui/NalavaneEmblem";
import { ExternalAction } from "../ui/ExternalAction";
import { SahyadriFooterRidge } from "../ui/DaylightGraphics";
import { LanguagePill } from "./LanguagePill";

export function EditorialFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const village = getVillage();

  return (
    <div className="no-print mt-16">
      <SahyadriFooterRidge />
      <footer className="border-t border-[#E2E8F0] bg-gradient-to-b from-[#F1F5F9] via-[#F8FAFC] to-[#EFF6FF] pb-24 text-[#0F172A] lg:pb-0">
        <div className="sm-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <NalavaneEmblem className="h-10 w-10 shrink-0" />
              <div>
                <div className="font-display text-xl text-[#0F172A]">{dict.site.name}</div>
                <div className="text-xs font-semibold text-[#334155]">{dict.site.place}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#334155]">
              {pickText(village.office.address, lang)}
            </p>
            <LanguagePill lang={lang} variant="dark" />
          </div>

          <div>
            <h2 className="mb-3 font-sans text-xs font-bold uppercase tracking-widest text-[#065F46]">
              {dict.footer.hubs}
            </h2>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/seva", label: dict.nav.seva },
                { href: "/karbhar", label: dict.nav.karbhar },
                { href: "/jalyukta", label: dict.nav.jalyukta },
                { href: "/gaav", label: dict.nav.gaav },
                { href: "/sampark", label: dict.nav.sampark },
              ].map((l) => (
                <li key={l.href}>
                  <a href={localePath(lang, l.href)} className="font-medium text-[#334155] transition hover:text-[#047857]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 font-sans text-xs font-bold uppercase tracking-widest text-[#065F46]">
              {dict.footer.portals}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <ExternalAction href={village.officialPortals.aapleSarkar} srHint={dict.site.external} className="font-medium text-[#334155] transition hover:text-[#047857]">
                  {lang === "mr" ? "आपले सरकार" : "Aaple Sarkar"}
                </ExternalAction>
              </li>
              <li>
                <ExternalAction href={village.officialPortals.eGramSwaraj} srHint={dict.site.external} className="font-medium text-[#334155] transition hover:text-[#047857]">
                  {lang === "mr" ? "ई-ग्रामस्वराज" : "eGramSwaraj"}
                </ExternalAction>
              </li>
              <li>
                <ExternalAction href={village.officialPortals.puneZillaParishad} srHint={dict.site.external} className="font-medium text-[#334155] transition hover:text-[#047857]">
                  {lang === "mr" ? "पुणे जिल्हा परिषद" : "Pune Zilla Parishad"}
                </ExternalAction>
              </li>
              <li>
                <ExternalAction href={village.officialPortals.civilRegistrationSystem} srHint={dict.site.external} className="font-medium text-[#334155] transition hover:text-[#047857]">
                  {lang === "mr" ? "CRS जन्म-मृत्यू" : "CRS Birth / Death"}
                </ExternalAction>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 font-sans text-xs font-bold uppercase tracking-widest text-[#065F46]">
              {dict.footer.compliance}
            </h2>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/policies?tab=accessibility", label: dict.policies.tabAccess },
                { href: "/policies?tab=privacy", label: dict.policies.tabPrivacy },
                { href: "/policies?tab=terms", label: dict.policies.tabTerms },
                { href: "/policies?tab=hyperlink", label: dict.policies.tabHyperlink },
                { href: "/policies?tab=sitemap", label: dict.policies.tabSitemap },
              ].map((l) => (
                <li key={l.href}>
                  <a href={localePath(lang, l.href)} className="font-medium text-[#334155] transition hover:text-[#047857]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#CBD5E1]/70">
          <div className="sm-container flex flex-col gap-2 py-5 text-xs text-[#334155] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-[#0F172A]">{dict.footer.copyright}</p>
              <p className="mt-0.5">{dict.footer.disclaimer}</p>
            </div>
            <div className="shrink-0 font-semibold text-[#0F172A]">
              {dict.site.lastUpdated}: {formatDate(village.updatedAt, lang)}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
