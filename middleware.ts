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
    try {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    } catch {
      // req.url is always valid in practice; this guard only exists so a
      // malformed request can never crash the edge function.
      return NextResponse.next();
    }
  }
  const res = NextResponse.next();
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/admin/:path*"],
};
