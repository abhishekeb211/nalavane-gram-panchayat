import type { Metadata } from "next";
import { SearchResults } from "@/components/info-pages";
import { firstParam, manyParams } from "@/lib/format";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: locale === "en" ? "Search results" : "शोध निकाल" };
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <SearchResults q={firstParam(params.q)} types={manyParams(params.type)} status={firstParam(params.status)} />;
}
