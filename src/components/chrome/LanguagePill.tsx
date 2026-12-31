"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { switchLocalePath, type Locale } from "@/i18n/config";

export function LanguagePill({
  lang,
  variant = "light",
}: {
  lang: Locale;
  variant?: "light" | "dark";
}) {
  const pathname = usePathname() || "/";
  const [tail, setTail] = useState("");

  useEffect(() => {
    const sync = () => setTail(`${window.location.search}${window.location.hash}`);
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [pathname]);

  const mrHref = switchLocalePath(pathname, "mr", tail);
  const enHref = switchLocalePath(pathname, "en", tail);

  const onSwitch = (target: Locale) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (target === lang) return;
    const exactHref = switchLocalePath(
      pathname,
      target,
      window.location.search,
      window.location.hash,
    );
    try {
      document.cookie = `lang=${target}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
      sessionStorage.setItem("sm-scroll-y", String(window.scrollY));
    } catch {
      // ignore
    }
    if (exactHref !== (target === "mr" ? mrHref : enHref)) {
      e.preventDefault();
      window.location.assign(exactHref);
    }
  };

  const shell =
    variant === "dark"
      ? "bg-white border border-[#CBD5E1] shadow-sm"
      : "bg-[#F1F5F9] border border-[#CBD5E1]";

  const activeCls = "bg-[#047857] text-white shadow-sm";
  const idleCls = "text-[#334155] hover:text-[#0F172A]";

  return (
    <div
      className={`inline-flex shrink-0 items-center rounded-full p-0.5 ${shell}`}
      role="group"
      aria-label={lang === "mr" ? "भाषा निवडा" : "Select language"}
      data-testid={variant === "light" ? "language-pill" : "footer-language-pill"}
    >
      <a
        href={mrHref}
        hrefLang="mr"
        lang="mr"
        aria-current={lang === "mr" ? "true" : undefined}
        onClick={onSwitch("mr")}
        data-testid={variant === "light" ? "lang-mr" : undefined}
        className={`inline-flex min-h-[38px] min-w-[54px] items-center justify-center rounded-full px-2.5 text-xs font-bold transition whitespace-nowrap ${
          lang === "mr" ? activeCls : idleCls
        }`}
      >
        मराठी
      </a>
      <a
        href={enHref}
        hrefLang="en"
        lang="en"
        aria-current={lang === "en" ? "true" : undefined}
        onClick={onSwitch("en")}
        data-testid={variant === "light" ? "lang-en" : undefined}
        className={`inline-flex min-h-[38px] min-w-[42px] items-center justify-center rounded-full px-2.5 text-xs font-bold transition whitespace-nowrap ${
          lang === "en" ? activeCls : idleCls
        }`}
      >
        EN
      </a>
    </div>
  );
}
