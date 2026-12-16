import type { Metadata } from "next";
import { ArchivePage } from "@/components/records";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: locale === "en" ? "Older notices" : "जुनी सूचना संग्रह" };
}

export default function Page() {
  return <ArchivePage />;
}
