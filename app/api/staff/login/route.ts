import { NextResponse } from "next/server";
import {
  publishSecret,
  roleFromPassword,
  signSession,
  STAFF_COOKIE,
  STAFF_COOKIE_MAX_AGE,
  staffCookieOptions,
  staffSecret,
} from "@/lib/session";

export async function POST(request: Request) {
  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const secret = staffSecret();
  const fail = (code: string) => NextResponse.redirect(new URL(`/staff/login?error=${code}`, request.url), 303);
  if (!secret) return fail("config");
  const role = roleFromPassword(password);
  if (!role) return fail("invalid");
  const signingSecret = role === "publisher" ? publishSecret() : secret;
  if (!signingSecret) return fail("invalid");
  const response = NextResponse.redirect(new URL("/staff", request.url), 303);
  response.cookies.set(STAFF_COOKIE, signSession(role, signingSecret), staffCookieOptions(STAFF_COOKIE_MAX_AGE));
  return response;
}
