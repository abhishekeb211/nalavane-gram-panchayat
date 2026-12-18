import type { Metadata } from "next";
import { WorksPage } from "@/components/records";
import { firstParam } from "@/lib/format";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Development works",
      description: "Development works list for Nalavane Gram Panchayat, Junnar taluka, Pune district.",
    };
  }
  return {
    title: "विकास कामे",
    description: "नळवणे ग्रामपंचायत, तालुका जुन्नर, जिल्हा पुणे येथील विकास कामांची यादी.",
  };
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <WorksPage status={firstParam(params.status)} />;
}
