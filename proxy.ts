import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // 1. Önce intlMiddleware'den yanıtı alalım
  const response = intlMiddleware(request);

  // 2. Hem isteğe hem yanıta header'ı ekleyelim (Garanti olsun)
  response.headers.set("x-pathname", pathname);
  request.headers.set("x-pathname", pathname);

  return response;
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
