import { NextResponse } from "next/server";
import { getAlert, saveAlert } from "@/lib/content";
import { canPublish, getSession } from "@/lib/session";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.redirect(new URL("/staff/login", request.url), 303);
  if (!canPublish(session.role)) return NextResponse.redirect(new URL("/staff?error=forbidden", request.url), 303);
  const form = await request.formData();
  const alert = getAlert();
  alert.active = String(form.get("active") ?? "") === "1";
  saveAlert(alert);
  return NextResponse.redirect(new URL("/staff?ok=alert", request.url), 303);
}
