import { logSearchRequest } from "@/lib/search-log";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ ok: false }, { status: 400 });
  }
  const q = String((body as { q?: unknown }).q ?? "");
  const resultCount = Number((body as { resultCount?: unknown }).resultCount ?? 0);
  if (!q.trim()) return Response.json({ ok: false }, { status: 400 });
  logSearchRequest(q, Number.isFinite(resultCount) ? resultCount : 0);
  return Response.json({ ok: true });
}
