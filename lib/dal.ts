import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, isAdminEmail } from "@/lib/auth";

/** Set REQUIRE_2FA=false to switch off the 2FA requirement (not recommended in production). */
const require2fa = process.env.REQUIRE_2FA !== "false";

/** Valid admin session (allowlisted email), regardless of 2FA enrollment. */
export const getAdminSession = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || !isAdminEmail(session.user.email)) return null;
  return session;
});

/**
 * The real authorization check. Call it in the admin layout AND at the top of every Server Action.
 * Admins without 2FA are sent to the security page to enroll first.
 */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  if (require2fa && !session.user.twoFactorEnabled) redirect("/admin/security");
  return session;
}
