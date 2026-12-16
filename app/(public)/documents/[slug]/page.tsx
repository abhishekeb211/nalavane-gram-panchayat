import type { Metadata } from "next";
import { DocumentDetail } from "@/components/records";
import { getDocument } from "@/lib/content";
import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const document = getDocument(slug);
  return { title: document ? tx(document.title, locale) : locale === "en" ? "Document" : "दस्तऐवज" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <DocumentDetail slug={slug} />;
}
