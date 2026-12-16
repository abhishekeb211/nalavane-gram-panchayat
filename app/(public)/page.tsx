import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: { absolute: locale === "en" ? "Nalavane Gram Panchayat" : "नळवणे ग्रामपंचायत" } };
}

export default function Page() {
  return <HomePage />;
}
