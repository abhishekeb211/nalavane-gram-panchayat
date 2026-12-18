import type { Metadata } from "next";
import { NoticesPage } from "@/components/records";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Notices and Gram Sabha",
      description: "Current notices, Gram Sabha meetings, and resolutions of Nalavane Gram Panchayat, Junnar, Pune.",
    };
  }
  return {
    title: "सूचना व ग्रामसभा",
    description: "नळवणे ग्रामपंचायत, जुन्नर, पुणे यांच्या चालू सूचना, ग्रामसभा आणि ठराव.",
  };
}

export default function Page() {
  return <NoticesPage />;
}
