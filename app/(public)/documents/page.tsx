import type { Metadata } from "next";
import { DocumentsPage } from "@/components/records";
import { firstParam } from "@/lib/format";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Documents",
      description: "Published documents of Nalavane Gram Panchayat, Junnar, Pune.",
    };
  }
  return {
    title: "दस्तऐवज",
    description: "नळवणे ग्रामपंचायत, जुन्नर, पुणे येथे प्रसिद्ध दस्तऐवज.",
  };
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <DocumentsPage category={firstParam(params.category)} />;
}
