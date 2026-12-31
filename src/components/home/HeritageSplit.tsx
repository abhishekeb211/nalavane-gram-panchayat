import Image from "next/image";
import { ArrowRight, Landmark, Phone } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { formatDigits } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/mr";

export function HeritageSplit({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const helplines = [
    { dial: "112", label: dict.home.helplineItems.emergency },
    { dial: "108", label: dict.home.helplineItems.ambulance },
    { dial: "1962", label: dict.home.helplineItems.vet },
    { dial: "18001208040", display: "1800 120 8040", label: dict.home.helplineItems.aaple },
  ];

  return (
    <section className="sm-container py-8">
      <div className="grid gap-6 lg:grid-cols-12">
        <article className="sm-card grid gap-6 overflow-hidden border-[#FDBA74]/60 bg-gradient-to-br from-white via-white to-[#FFF7ED]/70 p-5 sm:grid-cols-[220px_1fr] sm:items-center sm:p-6 lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-white shadow-md sm:aspect-square">
            <Image
              src="/media/photos/khandoba-nalawane.jpg"
              alt={dict.home.templeTitle}
              fill
              sizes="(max-width: 640px) 100vw, 220px"
              className="object-cover"
            />
          </div>
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDBA74] bg-[#FFF7ED] px-3 py-1 text-xs font-bold text-[#9A3412]">
              <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.home.templeKicker}</span>
            </div>
            <h2 className="font-display text-2xl text-[#0F172A] sm:text-3xl">
              {dict.home.templeTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#334155]">{dict.home.templeBody}</p>
            <a
              href={localePath(lang, "/gaav#heritage")}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#C2410C] px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#9A3412]"
            >
              <span>{dict.home.templeCta}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>

        <div className="flex flex-col justify-between gap-4 rounded-[22px] border border-[#BAE6FD] bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE] p-6 shadow-sm lg:col-span-5">
          <div>
            <h2 className="font-display text-2xl text-[#0F172A]">{dict.home.helplineTitle}</h2>
            <p className="mt-1 text-xs font-medium text-[#334155]">{dict.home.helplineNote}</p>
          </div>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {helplines.map((h) => (
              <li key={h.dial}>
                <a
                  href={`tel:${h.dial}`}
                  className="flex min-h-[52px] items-center justify-between gap-3 rounded-2xl border border-[#BAE6FD] bg-white px-4 py-2.5 shadow-sm transition hover:border-[#0369A1] hover:shadow-md"
                >
                  <span className="text-xs font-semibold text-[#334155]">{h.label}</span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums text-sm font-extrabold text-[#0369A1]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatDigits(h.display ?? h.dial, lang)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
