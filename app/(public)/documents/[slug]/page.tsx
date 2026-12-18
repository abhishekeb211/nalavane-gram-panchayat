import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentDetail } from "@/components/records";
import { getDocument } from "@/lib/content";
import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import { isPublicDocument, notFoundMetadata, publicRecordDescription } from "@/lib/public-route";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const document = getDocument(slug);
  if (!isPublicDocument(document)) return notFoundMetadata(locale);
  return {
    title: tx(document.title, locale),
    description: publicRecordDescription(locale, tx(document.summary, locale) || tx(document.title, locale)),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isPublicDocument(getDocument(slug))) notFound();
  return <DocumentDetail slug={slug} />;
}
