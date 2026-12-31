import { Droplets, FileText, Hammer, PhoneCall } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/mr";

export function QuickActionTiles({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const tiles = [
    {
      href: "/seva",
      title: dict.home.quickTiles.docsTitle,
      sub: dict.home.quickTiles.docsSub,
      Icon: FileText,
      cardCls: "border-[#A7F3D0] bg-gradient-to-br from-white to-[#ECFDF5] hover:border-[#047857]",
      iconCls: "bg-[#047857] text-white",
      titleCls: "text-[#065F46]",
    },
    {
      href: "/jalyukta",
      title: dict.home.quickTiles.waterTitle,
      sub: dict.home.quickTiles.waterSub,
      Icon: Droplets,
      cardCls: "border-[#BAE6FD] bg-gradient-to-br from-white to-[#E0F2FE] hover:border-[#0369A1]",
      iconCls: "bg-[#0369A1] text-white",
      titleCls: "text-[#075985]",
    },
    {
      href: "/karbhar",
      title: dict.home.quickTiles.workTitle,
      sub: dict.home.quickTiles.workSub,
      Icon: Hammer,
      cardCls: "border-[#99F6E4] bg-gradient-to-br from-white to-[#F0FDFA] hover:border-[#0F766E]",
      iconCls: "bg-[#0F766E] text-white",
      titleCls: "text-[#115E59]",
    },
    {
      href: "/sampark",
      title: dict.home.quickTiles.phoneTitle,
      sub: dict.home.quickTiles.phoneSub,
      Icon: PhoneCall,
      cardCls: "border-[#FDBA74] bg-gradient-to-br from-white to-[#FFF7ED] hover:border-[#C2410C]",
      iconCls: "bg-[#C2410C] text-white",
      titleCls: "text-[#9A3412]",
    },
  ];

  return (
    <section
      aria-label={dict.home.quickTiles.label}
      data-testid="quick-action-tiles"
      className="sm-container pt-2 pb-6"
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tiles.map(({ href, title, sub, Icon, cardCls, iconCls, titleCls }) => (
          <a
            key={href}
            href={localePath(lang, href)}
            className={`group flex flex-col items-center gap-2.5 rounded-[22px] border p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${cardCls}`}
          >
            <span
              className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm transition group-hover:scale-105 ${iconCls}`}
              aria-hidden="true"
            >
              <Icon className="h-7 w-7" />
            </span>
            <span className={`text-base font-extrabold sm:text-lg ${titleCls}`}>{title}</span>
            <span className="text-xs font-medium text-[#334155] sm:text-sm">{sub}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
