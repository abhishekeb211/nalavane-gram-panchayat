import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import { PreferenceSync } from "@/components/site-header";
import { ui } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { SITE } from "@/lib/site";
import "./globals.css";

const noto = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-noto",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const name = SITE.name[locale];
  const description =
    locale === "en"
      ? "Nalavane Gram Panchayat, Taluka Junnar, District Pune. Citizen services, notices, and the village public record."
      : "नळवणे ग्रामपंचायत, तालुका जुन्नर, जिल्हा पुणे. नागरिक सेवा, सूचना आणि गावाची सार्वजनिक नोंद.";
  return {
    title: {
      default: name,
      template: `%s · ${name}`,
    },
    description,
    openGraph: {
      title: SITE.name.mr,
      description,
    },
  };
}

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const copy = ui(locale);
  return (
    <html lang={locale === "en" ? "en" : "mr"} data-text="md" suppressHydrationWarning>
      <head>
        {/* Parses before paint. next/script beforeInteractive only queues until hydration. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var r=document.documentElement;var t=localStorage.getItem("nalavane-text");if(t==="xl")t="lg";if(t==="sm"||t==="md"||t==="lg")r.setAttribute("data-text",t);var c=localStorage.getItem("nalavane-contrast");if(c==="high")r.setAttribute("data-contrast","high")}catch(e){}})()',
          }}
        />
      </head>
      <body className={`${noto.variable} ${inter.variable}`}>
        <PreferenceSync />
        <a className="skip-link" href="#content">{copy.skip}</a>
        {children}
      </body>
    </html>
  );
}
