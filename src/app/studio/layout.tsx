import { Noto_Sans_Devanagari } from "next/font/google";
import "../globals.css";

const noto = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata = {
  title: "ऑपरेटर स्टुडिओ — नळवणे ग्रामपंचायत",
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mr" className={noto.variable}>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">{children}</body>
    </html>
  );
}
