import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { cleanPublicPath, getDocument, getNotice, getWork, upsertDocument, upsertNotice, upsertWork } from "@/lib/content";
import { todayISO } from "@/lib/format";
import { canPublish, getSession } from "@/lib/session";
import type { DocCategory, DocRecord, LocalText, Notice, NoticeKind, PublishStatus, Work, WorkStatus } from "@/lib/types";

function back(request: Request, target: string) {
  return NextResponse.redirect(new URL(target, request.url), 303);
}

function readonlyBack(request: Request, collection: string, id: string) {
  if (collection === "notices" || collection === "works" || collection === "documents") {
    return back(request, `/staff/edit/${collection}/${id || "new"}?error=readonly`);
  }
  return back(request, "/staff?error=readonly");
}

function clip(value: FormDataEntryValue | null, max = 6000) {
  return String(value ?? "").replace(/\0/g, "").trim().slice(0, max);
}

function local(form: FormData, mrKey: string, enKey: string, max = 6000): LocalText {
  return { mr: clip(form.get(mrKey), max), en: clip(form.get(enKey), max) };
}

function lines(form: FormData, mrKey: string, enKey: string): LocalText[] {
  const mr = clip(form.get(mrKey), 8000).split("\n").map((line) => line.trim()).filter(Boolean);
  const en = clip(form.get(enKey), 8000).split("\n").map((line) => line.trim()).filter(Boolean);
  return Array.from({ length: Math.max(mr.length, en.length) }, (_, index) => ({
    mr: mr[index] ?? "",
    en: en[index] ?? "",
  }));
}

function dateOrBlank(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "";
}

function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(5, 7));
  const day = Number(value.slice(8, 10));
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function cleanId(value: string, prefix: string) {
  if (/^[a-z0-9-]{3,80}$/.test(value)) return value;
  return `${prefix}-${Date.now().toString(36)}`;
}

async function takeUpload(entry: FormDataEntryValue | null, id: string): Promise<string | null> {
  if (!(entry instanceof File) || entry.size <= 0) return "";
  if (entry.size > 2 * 1024 * 1024) return null;
  const ext = path.extname(entry.name).toLowerCase();
  if (![".pdf", ".txt", ".png", ".jpg", ".jpeg", ".webp"].includes(ext)) return null;
  const filename = `${id.replace(/[^a-z0-9-]/g, "")}${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, filename), Buffer.from(await entry.arrayBuffer()));
  return `/uploads/${filename}`;
}

function statusFor(action: string): PublishStatus | null {
  if (action === "draft") return "draft";
  if (action === "preview") return "preview";
  if (action === "publish") return "published";
  if (action === "archive") return "archived";
  return null;
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return back(request, "/staff/login");
  const form = await request.formData();
  const collection = String(form.get("collection") ?? "");
  const action = String(form.get("action") ?? "");
  const nextStatus = statusFor(action);
  if (!nextStatus) return back(request, "/staff?error=action");
  const title = local(form, "titleMr", "titleEn", 300);
  const rawId = clip(form.get("id"));
  if (!title.mr) return back(request, `/staff/edit/${collection}/${rawId || "new"}?error=title`);
  if ((nextStatus === "preview" || nextStatus === "published") && !clip(form.get("summaryMr"))) {
    const id = clip(form.get("id"));
    return back(request, `/staff/edit/${collection}/${id || "new"}?error=summary`);
  }
  if ((nextStatus === "published" || nextStatus === "archived") && !canPublish(session.role)) {
    return back(request, "/staff?error=forbidden");
  }

  const approver = clip(form.get("approver"), 120);
  const sample = form.get("sample") === "1";
  const publishedOnInput = clip(form.get("publishedOn"));
  if (nextStatus === "published") {
    if (collection !== "notices" && collection !== "works" && collection !== "documents") {
      return back(request, "/staff?error=collection");
    }
    const edit = `/staff/edit/${collection}/${rawId || "new"}`;
    if (!approver) return back(request, `${edit}?error=approver`);
    if (!isCalendarDate(publishedOnInput)) return back(request, `${edit}?error=date`);
    if (sample) return back(request, `${edit}?error=sample`);
  }

  const id = cleanId(clip(form.get("id")), collection === "works" ? "work" : collection === "documents" ? "doc" : "notice");
  const today = todayISO();
  const publishedOn = nextStatus === "published" ? publishedOnInput : (dateOrBlank(publishedOnInput) || today);
  let uploaded: string | null;
  try {
    uploaded = await takeUpload(form.get("upload"), id);
  } catch {
    return readonlyBack(request, collection, id);
  }
  if (uploaded === null) return back(request, `/staff/edit/${collection}/${id}?error=file`);
  const typedPath = cleanPublicPath(clip(form.get("filePath")), collection === "works" ? "photo" : "file");
  const photoTyped = cleanPublicPath(clip(form.get("photoPath")), "photo");
  if (typedPath === null || photoTyped === null) return back(request, `/staff/edit/${collection}/${id}?error=file`);
  const filePath = uploaded || (collection === "works" ? "" : typedPath);
  const photoPath = collection === "works" && uploaded ? uploaded : photoTyped;

  try {
  if (collection === "notices") {
    const existing = getNotice(id);
    if (session.role === "reviewer" && existing && (existing.status === "published" || existing.status === "archived")) {
      return back(request, "/staff?error=forbidden");
    }
    const kindValue = clip(form.get("kind"));
    const kind: NoticeKind = kindValue === "gram-sabha" || kindValue === "resolution" ? kindValue : "notice";
    const channel = clip(form.get("channel")) === "regional" ? "regional" : "official";
    const notice: Notice = {
      id,
      kind,
      channel,
      status: nextStatus,
      sample,
      title,
      summary: local(form, "summaryMr", "summaryEn"),
      body: local(form, "bodyMr", "bodyEn"),
      publishedOn,
      updatedAt: today,
      applicableDate: dateOrBlank(clip(form.get("applicableDate"))),
      deadline: dateOrBlank(clip(form.get("deadline"))),
      meetingDate: dateOrBlank(clip(form.get("meetingDate"))),
      time: clip(form.get("time"), 40),
      timeEn: clip(form.get("timeEn"), 40),
      timeIsSample: form.get("timeIsSample") === "1",
      venue: local(form, "venueMr", "venueEn", 300),
      venueIsSample: form.get("venueIsSample") === "1",
      agenda: lines(form, "agendaMr", "agendaEn"),
      sourceNote: existing?.sourceNote,
      filePath,
      photoPath,
      location: local(form, "locationMr", "locationEn", 300),
      approver,
    };
    upsertNotice(notice);
  } else if (collection === "works") {
    const existing = getWork(id);
    if (session.role === "reviewer" && existing && (existing.status === "published" || existing.status === "archived")) {
      return back(request, "/staff?error=forbidden");
    }
    const workValue = clip(form.get("workStatus"));
    const workStatus: WorkStatus = workValue === "ongoing" || workValue === "complete" ? workValue : "planned";
    const work: Work = {
      id,
      status: nextStatus,
      sample,
      title,
      summary: local(form, "summaryMr", "summaryEn"),
      body: local(form, "bodyMr", "bodyEn"),
      publishedOn,
      updatedAt: today,
      category: clip(form.get("category"), 80) || "विकास काम",
      workStatus,
      displayStatus: existing?.displayStatus,
      progressNote: local(form, "progressMr", "progressEn"),
      approvedCost: clip(form.get("approvedCost"), 80),
      filePath: "",
      photoPath,
      location: local(form, "locationMr", "locationEn", 300),
      approver,
    };
    upsertWork(work);
  } else if (collection === "documents") {
    const existing = getDocument(id);
    if (session.role === "reviewer" && existing && (existing.status === "published" || existing.status === "archived")) {
      return back(request, "/staff?error=forbidden");
    }
    const categoryValue = clip(form.get("category"));
    const categories: DocCategory[] = ["form", "budget", "report", "tender", "rti"];
    const category: DocCategory = categories.includes(categoryValue as DocCategory) ? (categoryValue as DocCategory) : "form";
    const languageValue = clip(form.get("language"));
    const language = languageValue === "en" || languageValue === "both" ? languageValue : "mr";
    const document: DocRecord = {
      id,
      status: nextStatus,
      sample,
      title,
      summary: local(form, "summaryMr", "summaryEn"),
      body: local(form, "bodyMr", "bodyEn"),
      publishedOn,
      updatedAt: today,
      category,
      language,
      filePath,
      photoPath,
      location: local(form, "locationMr", "locationEn", 300),
      approver,
    };
    upsertDocument(document);
  } else {
    return back(request, "/staff?error=collection");
  }
  } catch {
    return readonlyBack(request, collection, id);
  }

  if (nextStatus === "preview") return back(request, `/staff/preview/${collection}/${id}`);
  return back(request, `/staff/edit/${collection}/${id}?ok=${nextStatus}`);
}
