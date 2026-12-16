import type { Metadata } from "next";
import { NoticeDetail } from "@/components/records";
import { getNotice } from "@/lib/content";
import { tx } from "@/lib/format";
import { getLocale } from "@/lib/locale";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const notice = getNotice(slug);
  return { title: notice ? tx(notice.title, locale) : locale === "en" ? "Notice" : "सूचना" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <NoticeDetail slug={slug} />;
}
