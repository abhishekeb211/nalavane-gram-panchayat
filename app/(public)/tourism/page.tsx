import type { Metadata } from "next";
import { TourismPage } from "@/components/tourism-page";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Tourism",
      description:
        "What a visitor can see in Nalavane, and places nearby in Junnar, for Nalavane Gram Panchayat, Junnar, Pune. Nearby forts, ghats, and temples are not run by this Gram Panchayat.",
    };
  }
  return {
    title: "पर्यटन",
    description:
      "नळवणे ग्रामपंचायत, जुन्नर, पुणे येथे पाहुण्याला गावात काय दिसते, आणि जुन्नरमधील जवळची ठिकाणे. जवळचे किल्ले, घाट आणि मंदिरे या ग्रामपंचायतीची नाहीत.",
  };
}

export default function Page() {
  return <TourismPage />;
}
