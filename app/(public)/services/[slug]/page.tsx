import type { Metadata } from "next";
import { ServiceDetail } from "@/components/records";
import { getService } from "@/lib/content";
import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const service = getService(slug);
  return { title: service ? tx(service.title, locale) : locale === "en" ? "Service" : "सेवा" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceDetail slug={slug} />;
}
