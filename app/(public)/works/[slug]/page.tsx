import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkDetail } from "@/components/records";
import { getWork } from "@/lib/content";
import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import { isPublicWork, notFoundMetadata, publicRecordDescription } from "@/lib/public-route";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const work = getWork(slug);
  if (!isPublicWork(work)) return notFoundMetadata(locale);
  return {
    title: tx(work.title, locale),
    description: publicRecordDescription(locale, tx(work.summary, locale) || tx(work.title, locale)),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isPublicWork(getWork(slug))) notFound();
  return <WorkDetail slug={slug} />;
}
