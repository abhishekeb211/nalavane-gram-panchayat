import type { Metadata } from "next";
import { VillagePage } from "@/components/village-page";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Village and Panchayat",
      description: "Village and Gram Panchayat profile for Nalavane, Junnar, Pune, including the introduction and details still awaiting office verification.",
    };
  }
  return {
    title: "गाव व पंचायत",
    description: "नळवणे गाव आणि ग्रामपंचायत, तालुका जुन्नर, जिल्हा पुणे. गावाचा परिचय आणि कार्यालय पडताळणीसाठी बाकी असलेली माहिती.",
  };
}

export default function Page() {
  return <VillagePage />;
}
