import type { Metadata } from "next";
import { VillagePage } from "@/components/village-page";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: locale === "en" ? "Village and Panchayat" : "गाव व पंचायत" };
}

export default function Page() {
  return <VillagePage />;
}
