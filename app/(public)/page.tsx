import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Home",
      description: "Home page of Nalavane Gram Panchayat in Junnar, Pune. Village information, services, and notices.",
    };
  }
  return {
    title: "मुखपृष्ठ",
    description: "नळवणे ग्रामपंचायतीचे मुखपृष्ठ. तालुका जुन्नर, जिल्हा पुणे येथील गाव माहिती, सेवा आणि सूचना.",
  };
}

export default function Page() {
  return <HomePage />;
}
