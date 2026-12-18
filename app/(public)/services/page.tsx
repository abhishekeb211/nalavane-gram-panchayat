import type { Metadata } from "next";
import { ServicesPage } from "@/components/records";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Citizen Services",
      description: "Citizen services at Nalavane Gram Panchayat, Junnar, Pune. Certificate and registration applications are on the official portal.",
    };
  }
  return {
    title: "नागरिक सेवा",
    description: "नळवणे ग्रामपंचायत, जुन्नर, पुणे येथील नागरिक सेवा. दाखले आणि नोंदणी अधिकृत पोर्टलवर.",
  };
}

export default function Page() {
  return <ServicesPage />;
}
