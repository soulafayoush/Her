import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/**
 * Optimistic gate only: redirects people without a session cookie to the login page.
 * The REAL authorization check is requireAdmin() in lib/dal.ts (admin layout + every Server Action).
 * In Next.js 16 rename this file to proxy.ts and the function to proxy.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // Public entry points: the login form and the 2FA code step (no full session exists yet)
  if (pathname === "/admin/login" || pathname === "/admin/two-factor") return NextResponse.next();

  if (!getSessionCookie(req)) {
    const url = new URL("/admin/login", req.url);
    return NextResponse.redirect(url);
  }
  const res = NextResponse.next();
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/admin/:path*"],
};
