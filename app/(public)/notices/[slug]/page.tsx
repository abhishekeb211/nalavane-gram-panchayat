import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NoticeDetail } from "@/components/records";
import { getNotice } from "@/lib/content";
import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import { isPublicNotice, notFoundMetadata, publicRecordDescription } from "@/lib/public-route";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const notice = getNotice(slug);
  if (!isPublicNotice(notice)) return notFoundMetadata(locale);
  return {
    title: tx(notice.title, locale),
    description: publicRecordDescription(locale, tx(notice.summary, locale) || tx(notice.title, locale)),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isPublicNotice(getNotice(slug))) notFound();
  return <NoticeDetail slug={slug} />;
}
