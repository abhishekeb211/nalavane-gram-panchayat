import { Editor } from "@/components/staff-views";
import { firstParam } from "@/lib/format";
import { requireSession } from "@/lib/session";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ collection: string; id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await requireSession();
  const { collection, id } = await params;
  const query = await searchParams;
  return <Editor collection={collection} id={id} role={session.role} ok={firstParam(query.ok)} error={firstParam(query.error)} />;
}
