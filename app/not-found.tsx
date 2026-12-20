import type { Metadata } from "next";
import { Footer, Header } from "@/components/bits";
import { NotFoundView } from "@/components/info-pages";
import { getLocale } from "@/lib/locale";
import { notFoundMetadata } from "@/lib/public-route";

export async function generateMetadata(): Promise<Metadata> {
  return notFoundMetadata(await getLocale());
}

export default async function NotFound() {
  const locale = await getLocale();
  return (
    <>
      <Header />
      <main id="content" className="page">
        <NotFoundView locale={locale} />
      </main>
      <Footer />
    </>
  );
}
