import type { Metadata } from "next";
import { SchemesPage } from "@/components/schemes-page";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: locale === "en" ? "Government schemes" : "शासकीय योजना" };
}

export default function Page() {
  return <SchemesPage />;
}
