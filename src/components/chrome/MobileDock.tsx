"use client";

import { usePathname } from "next/navigation";
import { Droplets, FileText, Home, Search, ShieldCheck } from "lucide-react";
import { localePath, stripLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { openCommandPalette } from "./CommandPalette";

export function MobileDock({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const pathname = usePathname() || "/";
  const bare = stripLocale(pathname);

  const items = [
    { href: "/", label: dict.nav.home, Icon: Home },
    { href: "/seva", label: dict.nav.seva, Icon: FileText },
    { href: "/karbhar", label: dict.nav.karbhar, Icon: ShieldCheck },
    { href: "/jalyukta", label: dict.nav.jalyukta, Icon: Droplets },
  ];

  return (
    <nav
      aria-label={dict.nav.mobileLabel}
      className="no-print fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-full border border-[#CBD5E1] bg-white/95 p-1.5 text-[#334155] shadow-[0_12px_32px_-8px_rgba(15,23,42,0.22)] backdrop-blur-xl lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {items.map(({ href, label, Icon }) => {
          const active = href === "/" ? bare === "/" : bare === href || bare.startsWith(`${href}/`);
          return (
            <li key={href}>
              <a
                href={localePath(lang, href)}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[10px] font-bold transition ${
                  active
                    ? "bg-[#047857] text-white shadow-sm"
                    : "text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="leading-none">{label}</span>
              </a>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            onClick={openCommandPalette}
            className="flex min-h-[48px] w-full flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[10px] font-bold text-[#334155] transition hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="leading-none">{dict.nav.search}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
