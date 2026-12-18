import type { Metadata } from "next";
import { SchemesPage } from "@/components/schemes-page";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Government schemes",
      description: "Government scheme guidance for Nalavane Gram Panchayat, Junnar, Pune. Applications remain on the official portals.",
    };
  }
  return {
    title: "शासकीय योजना",
    description: "नळवणे ग्रामपंचायत, जुन्नर, पुणे भागासाठी शासकीय योजनांचे मार्गदर्शन. अर्ज अधिकृत पोर्टलवर राहतात.",
  };
}

export default function Page() {
  return <SchemesPage />;
}
