import { Footer, Header } from "@/components/bits";
import { NotFoundView } from "@/components/info-pages";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="content" className="page">
        <NotFoundView />
      </main>
      <Footer />
    </>
  );
}
