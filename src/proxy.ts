import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const url = request.nextUrl.clone();
    url.pathname = "/studio";
    return NextResponse.redirect(url, 307);
  }

  if (pathname === "/mr" || pathname.startsWith("/mr/")) {
    const stripped = pathname.replace(/^\/mr(?=\/|$)/, "") || "/";
    const url = request.nextUrl.clone();
    url.pathname = stripped === "/village" ? "/gaav" : stripped;
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/village" || pathname === "/village/") {
    const url = request.nextUrl.clone();
    url.pathname = "/gaav";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/en/village" || pathname === "/en/village/") {
    const url = request.nextUrl.clone();
    url.pathname = "/en/gaav";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  if (pathname === "/") {
    const saved = request.cookies.get("lang")?.value;
    const referer = request.headers.get("referer") ?? "";
    const host = request.headers.get("host") ?? "";
    let switchingFromEn = false;
    if (referer && host) {
      try {
        const ref = new URL(referer);
        switchingFromEn =
          ref.host === host && (ref.pathname === "/en" || ref.pathname.startsWith("/en/"));
      } catch {
        switchingFromEn = false;
      }
    }

    if (saved === "en" && !switchingFromEn) {
      const url = request.nextUrl.clone();
      url.pathname = "/en";
      return NextResponse.redirect(url, 307);
    }

    const url = request.nextUrl.clone();
    url.pathname = "/mr";
    const res = NextResponse.rewrite(url);
    if (switchingFromEn) {
      res.cookies.set("lang", "mr", {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return res;
  }

  const url = request.nextUrl.clone();
  url.pathname = `/mr${pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!api|studio|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|.*\\..*).*)",
  ],
};
