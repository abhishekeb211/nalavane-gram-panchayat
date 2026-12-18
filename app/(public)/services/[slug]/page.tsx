import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/records";
import { getService } from "@/lib/content";
import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import { publicRecordDescription } from "@/lib/public-route";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const service = getService(slug);
  if (!service) notFound();
  return {
    title: tx(service.title, locale),
    description: publicRecordDescription(locale, tx(service.summary, locale) || tx(service.title, locale)),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getService(slug)) notFound();
  return <ServiceDetail slug={slug} />;
}
