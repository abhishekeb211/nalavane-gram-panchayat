"use client";

import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { localePath, stripLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { NalavaneEmblem } from "../ui/NalavaneEmblem";
import { LanguagePill } from "./LanguagePill";
import { A11yPopover } from "./A11yPopover";
import { openCommandPalette } from "./CommandPalette";

export function FloatingHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const pathname = usePathname() || "/";
  const bare = stripLocale(pathname);

  const links = [
    { href: "/seva", label: dict.nav.seva },
    { href: "/karbhar", label: dict.nav.karbhar },
    { href: "/jalyukta", label: dict.nav.jalyukta },
    { href: "/gaav", label: dict.nav.gaav },
    { href: "/sampark", label: dict.nav.sampark },
  ];

  const isActive = (href: string) => bare === href || bare.startsWith(`${href}/`);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/88 shadow-[0_4px_20px_-14px_rgba(15,23,42,0.12)] backdrop-blur-xl">
      <a href="#main-content" className="skip-link">
        {dict.a11y.skip}
      </a>

      <div className="sm-container flex h-[68px] items-center justify-between gap-2 sm:gap-4">
        <a
          href={localePath(lang, "/")}
          className="flex min-w-0 shrink-0 items-center gap-2.5"
        >
          <NalavaneEmblem className="h-9 w-9 shrink-0" />
          <div className="leading-none">
            <span className="block font-display text-xl text-[#0F172A]">
              {dict.site.shortName}
            </span>
            <span className="hidden text-[11px] font-semibold text-[#334155] sm:block">
              {dict.site.place}
            </span>
          </div>
        </a>

        {/* Single-line desktop navigation — only 5 unified hubs */}
        <nav
          aria-label={dict.nav.primaryLabel}
          className="hidden items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F1F5F9]/90 p-1 shadow-inner lg:flex"
        >
          {links.map((item) => {
            const active = isActive(item.href);
            return (
              <a
                key={item.href}
                href={localePath(lang, item.href)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[38px] items-center rounded-full px-4 py-1 text-sm font-semibold transition whitespace-nowrap ${
                  active
                    ? "bg-[#047857] text-white shadow-sm"
                    : "text-[#334155] hover:bg-white hover:text-[#0F172A]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label={dict.command.trigger}
            data-testid="command-trigger"
            className="hidden min-h-[42px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-3.5 text-sm font-medium text-[#334155] shadow-sm transition hover:border-[#047857] hover:text-[#0F172A] md:inline-flex"
          >
            <Search className="h-4 w-4 text-[#047857]" aria-hidden="true" />
            <span>{dict.command.trigger}</span>
            <kbd className="hidden rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[10px] font-bold text-[#0F172A] lg:inline-block">
              {dict.command.shortcut}
            </kbd>
          </button>

          <A11yPopover lang={lang} dict={dict} />
          <LanguagePill lang={lang} variant="light" />
        </div>
      </div>
    </header>
  );
}
