import { LoginForm } from "@/components/staff-views";
import { firstParam } from "@/lib/format";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <LoginForm error={firstParam(params.error)} />;
}
