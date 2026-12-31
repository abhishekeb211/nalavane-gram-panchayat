import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageSquareWarning, Phone } from "lucide-react";
import { buildAlternates, isLocale, pickText, type Locale } from "@/i18n/config";
import { formatDigits } from "@/i18n/format";
import { getDictionary, getVillage } from "@/data/loaders";
import { ExternalAction } from "@/components/ui/ExternalAction";
import { SpeakButton } from "@/components/ui/SpeakButton";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  return { title: dict.sampark.title, description: dict.sampark.subtitle, alternates: buildAlternates(lang, "/sampark") };
}

export default async function SamparkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const v = getVillage();

  return (
    <div className="sm-container space-y-10 py-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <h1 className="font-display text-4xl text-[#0F172A] sm:text-5xl">{dict.sampark.title}</h1>
          <p className="text-base text-[#334155] sm:text-lg">{dict.sampark.subtitle}</p>
        </div>
        <SpeakButton
          lang={lang}
          text={`${dict.sampark.title}. ${pickText(v.office.address, lang)}. ${dict.home.helplineTitle}: 112, 108, 1962, 1800 120 8040.`}
          listenLabel={dict.speak.listen}
          stopLabel={dict.speak.stop}
        />
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="sm-card space-y-5 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-[#0F172A]">{dict.sampark.officeTitle}</h2>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#334155]">{dict.sampark.address}</div>
              <p className="text-sm font-medium text-[#0F172A]">{pickText(v.office.address, lang)}</p>
              <ExternalAction href={v.office.googleMapsUrl} srHint={dict.site.external} className="mt-1.5 text-sm font-bold text-[#047857] underline">
                {dict.sampark.directions}
              </ExternalAction>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0369A1]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#334155]">{dict.sampark.email}</div>
              <a href={`mailto:${v.office.email}`} className="text-sm font-bold text-[#0369A1] hover:underline">
                {v.office.email}
              </a>
              <p className="text-xs text-[#334155]">{pickText(v.office.emailNote, lang)}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#C2410C]">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#334155]">{dict.sampark.phone}</div>
              <p className="text-sm font-semibold text-[#9A3412]">{v.office.phone || dict.sampark.phonePending}</p>
              <p className="text-xs text-[#334155]">{pickText(v.office.stdCodeNote, lang)}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#92400E]">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#334155]">{dict.sampark.hours}</div>
              <p className="text-sm font-semibold text-[#9A3412]">{v.office.officeHours.mr ? pickText(v.office.officeHours, lang) : dict.sampark.hoursPending}</p>
            </div>
          </div>
        </section>

        <section id="grievance" className="sm-card space-y-5 p-6 sm:p-8">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl text-[#0F172A]">
            <MessageSquareWarning className="h-5 w-5 text-[#C2410C]" aria-hidden="true" />
            <span>{dict.sampark.grievanceTitle}</span>
          </h2>
          <p className="text-sm leading-relaxed text-[#334155]">{dict.sampark.grievanceBody}</p>
          <div className="flex flex-col gap-3">
            <ExternalAction href={v.officialPortals.aapleSarkar} srHint={dict.site.external} className="min-h-[48px] justify-center rounded-full bg-[#047857] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#065F46]">
              {dict.sampark.portalAaple}
            </ExternalAction>
            <ExternalAction href="https://pgportal.gov.in/" srHint={dict.site.external} className="min-h-[48px] justify-center rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-bold text-[#0F172A] shadow-sm hover:border-[#047857] hover:bg-[#ECFDF5]">
              {dict.sampark.portalCpgrams}
            </ExternalAction>
          </div>
          <div className="rounded-2xl border border-[#BAE6FD] bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE] p-4 text-xs">
            <div className="font-bold text-[#075985]">{dict.home.helplineTitle}</div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { dial: "112", label: dict.home.helplineItems.emergency },
                { dial: "108", label: dict.home.helplineItems.ambulance },
                { dial: "1962", label: dict.home.helplineItems.vet },
                { dial: "18001208040", disp: "1800 120 8040", label: dict.home.helplineItems.aaple },
              ].map((h) => (
                <a key={h.dial} href={`tel:${h.dial}`} className="rounded-xl border border-[#BAE6FD] bg-white p-2.5 font-bold text-[#0369A1] shadow-sm transition hover:border-[#0369A1]">
                  {formatDigits(h.disp ?? h.dial, lang)}
                  <span className="block text-[10px] font-medium text-[#334155]">{h.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
