import type { Metadata } from "next";
import { ContactPage } from "@/components/info-pages";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: locale === "en" ? "Contact" : "संपर्क" };
}

export default function Page() {
  return <ContactPage />;
}
