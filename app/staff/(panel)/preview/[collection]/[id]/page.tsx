import { Preview } from "@/components/staff-views";
import { requireSession } from "@/lib/session";

export default async function Page({ params }: { params: Promise<{ collection: string; id: string }> }) {
  await requireSession();
  const { collection, id } = await params;
  return <Preview collection={collection} id={id} />;
}
