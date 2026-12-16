"use client";

import { useEffect, useRef, useState } from "react";
import { NAV, navLabel, ui } from "@/lib/i18n";
import { SITE, localeHref, switchHref } from "@/lib/site";
import type { Locale } from "@/lib/types";

function barePath(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
}

function isCurrent(pathname: string, href: string): boolean {
  const bare = barePath(pathname);
  if (href === "/") return bare === "/";
  return bare === href || bare.startsWith(`${href}/`);
}

function SearchForm({
  id,
  locale,
  labelled,
}: {
  id: string;
  locale: Locale;
  labelled?: boolean;
}) {
  const copy = ui(locale);
  return (
    <form className={labelled ? "search-form labelled" : "search-form header-search"} action={localeHref(locale, "/search")} method="get" role="search">
      <label htmlFor={id} className={labelled ? undefined : "visually-hidden"}>
        {copy.searchLabel}
      </label>
      <input id={id} name="q" type="search" placeholder={copy.searchPlaceholder} autoComplete="off" enterKeyHint="search" />
      <button type="submit">{copy.searchButton}</button>
    </form>
  );
}

export function SiteHeader({
  locale,
  pathname,
  search,
}: {
  locale: Locale;
  pathname: string;
  search: string;
}) {
  const copy = ui(locale);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const field = panelRef.current?.querySelector("input");
    if (field instanceof HTMLElement) field.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = NAV.map((item) => (
    <li key={item.href}>
      <a className="nav-link" href={localeHref(locale, item.href)} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
        {navLabel(item, locale)}
      </a>
    </li>
  ));

  return (
    <header className="site-header" id="top">
      <div className="wrap header-inner">
        <div>
          <a className="brand" href={localeHref(locale, "/")}>
            <span className="brand-name" lang="mr">{SITE.name.mr}</span>
            <span className="brand-place" lang="mr">{SITE.place.mr}</span>
          </a>
          <p className="spelling-note">{copy.spellingNote}</p>
        </div>
        <div className="header-tools">
          <nav className="lang-switch" aria-label={copy.language}>
            <a href={switchHref(pathname, search, "mr")} hrefLang="mr" lang="mr" aria-current={locale === "mr" ? "true" : undefined}>
              मराठी
            </a>
            <span aria-hidden="true">|</span>
            <a href={switchHref(pathname, search, "en")} hrefLang="en" lang="en" aria-current={locale === "en" ? "true" : undefined}>
              English
            </a>
          </nav>
          <SearchForm id="header-search" locale={locale} />
          <button
            ref={buttonRef}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {copy.menu}
          </button>
        </div>
        <nav className="desktop-nav" aria-label={copy.mainNav}>
          <ul>{links}</ul>
        </nav>
      </div>
      <div id="mobile-menu" ref={panelRef} className="mobile-panel" hidden={!open}>
        <div className="wrap">
          <SearchForm id="menu-search" locale={locale} labelled />
          <nav aria-label={copy.mainNav}>
            <ul>{links}</ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
