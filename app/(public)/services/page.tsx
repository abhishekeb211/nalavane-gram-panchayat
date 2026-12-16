import type { Metadata } from "next";
import { ServicesPage } from "@/components/records";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: locale === "en" ? "Citizen Services" : "नागरिक सेवा" };
}

export default function Page() {
  return <ServicesPage />;
}
