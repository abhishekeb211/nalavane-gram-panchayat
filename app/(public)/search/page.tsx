import type { Metadata } from "next";
import { SearchResults } from "@/components/info-pages";
import { firstParam, manyParams } from "@/lib/format";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (locale === "en") {
    return {
      title: "Search results",
      description: "Search services, notices, documents, and works on the Nalavane Gram Panchayat website, Junnar, Pune.",
    };
  }
  return {
    title: "शोध निकाल",
    description: "नळवणे ग्रामपंचायत, जुन्नर, पुणे या संकेतस्थळावर सेवा, सूचना, दस्तऐवज आणि कामे शोधा.",
  };
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <SearchResults q={firstParam(params.q)} types={manyParams(params.type)} status={firstParam(params.status)} />;
}
