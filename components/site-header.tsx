"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { NAV, navLabel, ui } from "@/lib/i18n";
import { SITE, localeHref, switchHref } from "@/lib/site";
import type { Locale } from "@/lib/types";

const TEXT_KEY = "nalavane-text";
const CONTRAST_KEY = "nalavane-contrast";

const TEXT_STEPS = [
  { value: "sm", label: "textSmall" },
  { value: "md", label: "textDefault" },
  { value: "lg", label: "textLarge" },
] as const;

type TextSize = (typeof TEXT_STEPS)[number]["value"];

function barePath(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
}

function isCurrent(pathname: string, href: string): boolean {
  const bare = barePath(pathname);
  if (href === "/") return bare === "/";
  return bare === href || bare.startsWith(`${href}/`);
}

function readText(): TextSize {
  try {
    const value = localStorage.getItem(TEXT_KEY);
    // Older builds stored Large as xl (125%). Keep that choice on the Large step.
    if (value === "xl") {
      try {
        localStorage.setItem(TEXT_KEY, "lg");
      } catch {
        /* storage unavailable */
      }
      return "lg";
    }
    if (value === "sm" || value === "md" || value === "lg") return value;
  } catch {
    /* storage unavailable */
  }
  return "md";
}

const preferenceListeners = new Set<() => void>();

function emitPreferences() {
  preferenceListeners.forEach((listener) => listener());
}

function subscribePreferences(listener: () => void) {
  preferenceListeners.add(listener);
  return () => {
    preferenceListeners.delete(listener);
  };
}

function readContrast(): boolean {
  try {
    return localStorage.getItem(CONTRAST_KEY) === "high";
  } catch {
    return false;
  }
}

function applyPreferences(text: TextSize, high: boolean) {
  const root = document.documentElement;
  root.setAttribute("data-text", text);
  if (high) root.setAttribute("data-contrast", "high");
  else root.removeAttribute("data-contrast");
}

/** Restores saved text size and contrast after a dev remount clears the html attributes. */
export function PreferenceSync() {
  useLayoutEffect(() => {
    applyPreferences(readText(), readContrast());
  }, []);
  return null;
}

function NavLinks({ locale, pathname }: { locale: Locale; pathname: string }) {
  return (
    <ul>
      {NAV.map((item) => (
        <li key={item.href}>
          <a className="nav-link" href={localeHref(locale, item.href)} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
            {navLabel(item, locale)}
          </a>
        </li>
      ))}
    </ul>
  );
}

function IconSearch() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16 16.5 20.5 21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SearchForm({
  id,
  locale,
  labelled,
  inputRef,
  formId,
}: {
  id: string;
  locale: Locale;
  labelled?: boolean;
  inputRef?: RefObject<HTMLInputElement | null>;
  formId?: string;
}) {
  const copy = ui(locale);
  return (
    <form
      id={formId}
      className={labelled ? "search-form labelled" : "search-form header-search"}
      action={localeHref(locale, "/search")}
      method="get"
      role="search"
    >
      <label htmlFor={id} className={labelled ? undefined : "visually-hidden"}>
        {copy.searchLabel}
      </label>
      <input ref={inputRef} id={id} name="q" type="search" placeholder={copy.searchPlaceholder} autoComplete="off" enterKeyHint="search" />
      <button type="submit">{copy.searchButton}</button>
    </form>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true" focusable="false">
        <rect className="crest-bg" x="3" y="3" width="58" height="58" rx="14" fill="rgba(2,44,34,0.45)" stroke="var(--gold)" strokeWidth="2.2" />
        <circle className="crest-sun" cx="43" cy="20" r="6" fill="var(--saffron)" />
        <path
          className="crest-ridge"
          d="M11 39c5.6-8.4 10.6-12 15.8-12 3.8 0 6.6 2.6 9.2 5.8 2.4-4.6 5.8-8.4 10.2-8.4 2.2 0 4.2.8 6.4 2.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="crest-wave"
          d="M11 45.5c5.8 2.6 11.2 2.6 17 0s11.2-2.6 17 0c2.8 1.2 5.2 1.6 7.8.7"
          fill="none"
          stroke="var(--teal)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function A11yControls({
  locale,
  text,
  contrast,
  onText,
  onContrast,
}: {
  locale: Locale;
  text: TextSize;
  contrast: boolean;
  onText: (value: TextSize) => void;
  onContrast: () => void;
}) {
  const copy = ui(locale);

  return (
    <div className="a11y-group a11y-controls">
      <div className="text-size" role="group" aria-label={copy.textSize}>
        {TEXT_STEPS.map((step) => (
          <button key={step.value} type="button" aria-pressed={text === step.value} onClick={() => onText(step.value)}>
            {copy[step.label]}
          </button>
        ))}
      </div>
      <button type="button" className="contrast-toggle" aria-pressed={contrast} onClick={onContrast}>
        {contrast ? copy.contrastOn : copy.contrast}
      </button>
    </div>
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
  const [searchOpen, setSearchOpen] = useState(false);
  const text = useSyncExternalStore(subscribePreferences, readText, () => "md" as TextSize);
  const contrast = useSyncExternalStore(subscribePreferences, readContrast, () => false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const searchToggleRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    applyPreferences(readText(), readContrast());
  }, []);

  function chooseText(value: TextSize) {
    try {
      localStorage.setItem(TEXT_KEY, value);
    } catch {
      /* storage unavailable */
    }
    document.documentElement.setAttribute("data-text", value);
    emitPreferences();
  }

  function toggleContrast() {
    const next = !contrast;
    try {
      localStorage.setItem(CONTRAST_KEY, next ? "high" : "");
    } catch {
      /* storage unavailable */
    }
    if (next) document.documentElement.setAttribute("data-contrast", "high");
    else document.documentElement.removeAttribute("data-contrast");
    emitPreferences();
  }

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

  useEffect(() => {
    if (!searchOpen || open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        searchToggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    searchInputRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen, open]);

  return (
    <>
      <div className="preview-bar">
        <p className="wrap">{copy.spellingNote}</p>
      </div>
      <header className="site-header" id="top">
        <div className="wrap header-inner">
          <a className="brand" href={localeHref(locale, "/")}>
            <BrandMark />
            <span className="brand-text">
              <span className="brand-name" lang="mr">{SITE.name.mr}</span>
              <span className="brand-place" lang="mr">{SITE.place.mr}</span>
              <span className="brand-en" lang="en">{SITE.place.en}</span>
            </span>
          </a>
          <div className="header-tools">
            <div className="header-a11y">
              <A11yControls locale={locale} text={text} contrast={contrast} onText={chooseText} onContrast={toggleContrast} />
            </div>
            <nav className="lang-switch" aria-label={copy.language}>
              <a href={switchHref(pathname, search, "mr")} hrefLang="mr" lang="mr" aria-current={locale === "mr" ? "true" : undefined}>
                मराठी
              </a>
              <span aria-hidden="true">|</span>
              <a href={switchHref(pathname, search, "en")} hrefLang="en" lang="en" aria-current={locale === "en" ? "true" : undefined}>
                English
              </a>
            </nav>
            <div className={searchOpen ? "header-search-slot is-open" : "header-search-slot"}>
              <button
                ref={searchToggleRef}
                type="button"
                className="search-toggle"
                aria-expanded={searchOpen}
                aria-controls="header-search-form"
                onClick={() => setSearchOpen((value) => !value)}
              >
                <span className="visually-hidden">{copy.searchLabel}</span>
                <IconSearch />
              </button>
              <SearchForm id="header-search" formId="header-search-form" locale={locale} inputRef={searchInputRef} />
            </div>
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
            <NavLinks locale={locale} pathname={pathname} />
          </nav>
        </div>
        <div id="mobile-menu" ref={panelRef} className="mobile-panel" hidden={!open}>
          <div className="wrap">
            <div className="menu-a11y">
              <A11yControls locale={locale} text={text} contrast={contrast} onText={chooseText} onContrast={toggleContrast} />
            </div>
            <SearchForm id="menu-search" locale={locale} labelled />
            <nav aria-label={copy.mainNav}>
              <NavLinks locale={locale} pathname={pathname} />
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
