import type { Metadata } from "next";
import { WorkDetail } from "@/components/records";
import { getWork } from "@/lib/content";
import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const work = getWork(slug);
  return { title: work ? tx(work.title, locale) : locale === "en" ? "Work" : "काम" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <WorkDetail slug={slug} />;
}
