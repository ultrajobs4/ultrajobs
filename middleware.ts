import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getAuthToken } from "@/lib/auth";

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith("/dashboard")) {
    const token = getAuthToken(request);
    if (!token) {
      const loginUrl = new URL("/login", request.url);
      const returnTo = `${pathname}${search}`;
      loginUrl.searchParams.set("redirect", returnTo);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
