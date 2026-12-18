import type { Metadata } from "next";
import { NotFoundView } from "@/components/info-pages";
import { getLocale } from "@/lib/locale";
import { notFoundMetadata } from "@/lib/public-route";

export async function generateMetadata(): Promise<Metadata> {
  return notFoundMetadata(await getLocale());
}

export default function NotFound() {
  return (
    <div className="page">
      <NotFoundView />
    </div>
  );
}
