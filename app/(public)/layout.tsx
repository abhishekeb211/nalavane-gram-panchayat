import { Footer, Header } from "@/components/bits";
import { PrototypeBanner } from "@/components/prototype-banner";
import { getLocale } from "@/lib/locale";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <>
      <PrototypeBanner locale={locale} />
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </>
  );
}
