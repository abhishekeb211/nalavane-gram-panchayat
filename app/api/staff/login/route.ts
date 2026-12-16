import { NextResponse } from "next/server";
import { isRole, passwordMatches, signSession, STAFF_COOKIE, staffSecret } from "@/lib/session";

export async function POST(request: Request) {
  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const role = String(form.get("role") ?? "");
  const secret = staffSecret();
  const fail = (code: string) => NextResponse.redirect(new URL(`/staff/login?error=${code}`, request.url), 303);
  if (!secret) return fail("config");
  if (!isRole(role) || !passwordMatches(password, secret)) return fail("invalid");
  const response = NextResponse.redirect(new URL("/staff", request.url), 303);
  response.cookies.set(STAFF_COOKIE, signSession(role, secret), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
