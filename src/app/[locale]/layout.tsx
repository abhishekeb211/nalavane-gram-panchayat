import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Noto_Sans_Devanagari, Plus_Jakarta_Sans, Tiro_Devanagari_Marathi } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { isLocale, siteBaseUrl, type Locale } from "@/i18n/config";
import { getDictionary } from "@/data/loaders";
import { buildCommandIndex } from "@/data/search-index";
import { MotionProvider } from "@/components/chrome/MotionProvider";
import { ScrollRestorer } from "@/components/chrome/ScrollRestorer";
import { FloatingHeader } from "@/components/chrome/FloatingHeader";
import { CommandPalette } from "@/components/chrome/CommandPalette";
import { MobileDock } from "@/components/chrome/MobileDock";
import { EditorialFooter } from "@/components/chrome/EditorialFooter";

const tiro = Tiro_Devanagari_Marathi({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-tiro",
  display: "swap",
});

const notoDev = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export function generateStaticParams() {
  return [{ locale: "mr" }, { locale: "en" }];
}

export const viewport: Viewport = {
  themeColor: "#047857",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "mr";
  const dict = getDictionary(lang);
  const origin = siteBaseUrl() ?? "https://nalavane-gram-panchayat.vercel.app";
  return {
    metadataBase: new URL(origin),
    title: {
      default: `${dict.site.name} | ${dict.site.place}`,
      template: `%s | ${dict.site.name}`,
    },
    description: dict.site.heroSubtitle,
    openGraph: {
      locale: lang === "en" ? "en_IN" : "mr_IN",
      alternateLocale: lang === "en" ? "mr_IN" : "en_IN",
      type: "website",
      siteName: dict.site.name,
      title: `${dict.site.name} — ${dict.site.heroTitle}`,
      description: dict.site.heroSubtitle,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const dict = getDictionary(lang);
  const commandItems = buildCommandIndex();

  return (
    <html
      lang={lang}
      className={`${tiro.variable} ${notoDev.variable} ${jakarta.variable}`}
    >
      <body className="flex min-h-screen flex-col pb-24 lg:pb-0">
        <MotionProvider>
          <ScrollRestorer />
          <FloatingHeader lang={lang} dict={dict} />
          <CommandPalette lang={lang} dict={dict} items={commandItems} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <EditorialFooter lang={lang} dict={dict} />
          <MobileDock lang={lang} dict={dict} />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
