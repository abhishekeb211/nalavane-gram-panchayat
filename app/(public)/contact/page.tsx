import type { Metadata } from "next";
import { ContactPage } from "@/components/info-pages";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Contact",
      description: "Contact for the Nalavane Gram Panchayat office, Junnar, Pune. The address is listed. Office hours and a phone number are not published yet.",
    };
  }
  return {
    title: "संपर्क",
    description: "नळवणे ग्रामपंचायत कार्यालयाचा संपर्क, तालुका जुन्नर, जिल्हा पुणे. पत्ता दिलेला आहे. कार्यालय वेळ आणि दूरध्वनी अद्याप प्रसिद्ध नाहीत.",
  };
}

export default function Page() {
  return <ContactPage />;
}
