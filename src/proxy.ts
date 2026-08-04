import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, authSecret, isValidSessionToken } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const ok = await isValidSessionToken(
    request.cookies.get(SESSION_COOKIE)?.value,
    authSecret(),
  );
  if (ok) return NextResponse.next();

  // Audio is the thing worth protecting — never redirect it, just refuse.
  if (request.nextUrl.pathname.startsWith("/audio/")) {
    return new NextResponse("Not found", { status: 404 });
  }

  const login = new URL("/login", request.url);
  return NextResponse.redirect(login);
}

export const config = {
  // Runs on /audio/* too, which is the point: the mp3s are gated, not just the page.
  matcher: [
    "/((?!_next/static|_next/image|login|api/login|api/logout|art/|favicon.ico|robots.txt).*)",
  ],
};
