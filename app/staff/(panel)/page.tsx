import { Dashboard } from "@/components/staff-views";
import { firstParam } from "@/lib/format";
import { requireSession } from "@/lib/session";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const session = await requireSession();
  const params = await searchParams;
  return <Dashboard role={session.role} ok={firstParam(params.ok)} error={firstParam(params.error)} />;
}
