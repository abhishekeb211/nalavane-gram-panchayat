import type { Metadata } from "next";
import { StoryPage } from "@/components/story-page";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Village water story",
      description:
        "Drought-to-water films and press reports for Nalavane Gram Panchayat, Junnar, Pune. These are video and newspaper records, not Gram Panchayat resolutions.",
    };
  }
  return {
    title: "गावाची पाणी कहाणी",
    description:
      "नळवणे ग्रामपंचायत, जुन्नर, पुणे येथील दुष्काळापासून पाण्यापर्यंतचे चित्रपट आणि बातमी नोंदी. हे व्हिडिओ आणि वर्तमानपत्र नोंदी आहेत, ग्रामपंचायत ठराव नाहीत.",
  };
}

export default function Page() {
  return <StoryPage />;
}
