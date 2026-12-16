import type { Metadata } from "next";
import { NoticesPage } from "@/components/records";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: locale === "en" ? "Notices and Gram Sabha" : "सूचना व ग्रामसभा" };
}

export default function Page() {
  return <NoticesPage />;
}
