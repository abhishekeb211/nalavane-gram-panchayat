import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);
  requestHeaders.set("x-search", search);

  const english = pathname === "/en" || pathname.startsWith("/en/");
  requestHeaders.set("x-locale", english ? "en" : "mr");

  if (!english) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const stripped = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const url = request.nextUrl.clone();
  url.pathname = stripped;
  return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
