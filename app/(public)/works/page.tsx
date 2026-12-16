import type { Metadata } from "next";
import { WorksPage } from "@/components/records";
import { firstParam } from "@/lib/format";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: locale === "en" ? "Development works" : "विकास कामे" };
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <WorksPage status={firstParam(params.status)} />;
}
