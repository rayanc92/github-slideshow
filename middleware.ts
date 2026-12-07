import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
const locales = ["fr", "ar", "en"];
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/fr/") || pathname.startsWith("/ar/") || pathname.startsWith("/en/")) return;
  if (pathname === "/fr" || pathname === "/ar" || pathname === "/en") return;
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.includes(".")) return;
  const url = req.nextUrl.clone();
  url.pathname = `/fr${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
