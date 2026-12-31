import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { NextResponse } from "next/server";

const TransparencyPatchSchema = z.object({
  target: z.literal("transparency"),
  items: z.array(
    z.object({
      id: z.string(),
      status: z.enum(["published", "partial", "pending"]),
      lastUpdated: z.string().nullable(),
    }),
  ),
});

const NoticeAddSchema = z.object({
  target: z.literal("notice"),
  id: z.string().min(2),
  titleMr: z.string().min(2),
  titleEn: z.string().optional(),
  summaryMr: z.string().min(2),
  summaryEn: z.string().optional(),
  publishedOn: z.string().min(8),
});

const PayloadSchema = z.discriminatedUnion("target", [TransparencyPatchSchema, NoticeAddSchema]);

export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { ok: false, error: "स्टुडिओ संपादन केवळ स्थानिक (development) मोडमध्ये उपलब्ध आहे." },
      { status: 403 },
    );
  }

  try {
    const body = PayloadSchema.parse(await req.json());
    const liveDir = path.join(process.cwd(), "src", "data", "live");
    const today = new Date().toISOString().slice(0, 10);

    if (body.target === "transparency") {
      const file = path.join(liveDir, "transparency.json");
      const current = JSON.parse(fs.readFileSync(file, "utf8"));
      const map = new Map(body.items.map((i) => [i.id, i]));
      current.updatedAt = today;
      current.items = current.items.map((item: { id: string; status: string; lastUpdated: string | null }) => {
        const patch = map.get(item.id);
        return patch ? { ...item, status: patch.status, lastUpdated: patch.lastUpdated } : item;
      });
      fs.writeFileSync(file, JSON.stringify(current, null, 2) + "\n", "utf8");
      return NextResponse.json({ ok: true, updatedAt: today });
    }

    if (body.target === "notice") {
      const file = path.join(liveDir, "notices.json");
      const current = JSON.parse(fs.readFileSync(file, "utf8"));
      current.updatedAt = today;
      current.officialNotices.unshift({
        id: body.id.replace(/[^a-z0-9-]/gi, "-").toLowerCase(),
        title: { mr: body.titleMr, en: body.titleEn ?? "" },
        summary: { mr: body.summaryMr, en: body.summaryEn ?? "" },
        body: { mr: body.summaryMr, en: body.summaryEn ?? "" },
        publishedOn: body.publishedOn,
        archived: false,
      });
      fs.writeFileSync(file, JSON.stringify(current, null, 2) + "\n", "utf8");
      return NextResponse.json({ ok: true, updatedAt: today });
    }

    return NextResponse.json({ ok: false, error: "Unsupported target" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Invalid payload" },
      { status: 400 },
    );
  }
}
