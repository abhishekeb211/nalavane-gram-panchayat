import { NextResponse } from "next/server";
import { STAFF_COOKIE } from "@/lib/session";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/staff/login", request.url), 303);
  response.cookies.set(STAFF_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}
