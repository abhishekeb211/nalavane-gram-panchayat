import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import { getLocale } from "@/lib/locale";
import { ui } from "@/lib/i18n";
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

export const metadata: Metadata = {
  title: {
    default: "नळवणे ग्रामपंचायत",
    template: "%s · नळवणे ग्रामपंचायत",
  },
  description: "नळवणे ग्रामपंचायत, तालुका जुन्नर, जिल्हा पुणे. नागरिक सेवा, सूचना आणि गावाची सार्वजनिक नोंद.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const copy = ui(locale);
  return (
    <html lang={locale === "en" ? "en" : "mr"}>
      <body className={`${noto.variable} ${inter.variable}`}>
        <a className="skip-link" href="#content">{copy.skip}</a>
        {children}
      </body>
    </html>
  );
}
