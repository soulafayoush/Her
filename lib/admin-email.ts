/** Parse the ADMIN_EMAILS env value into a normalized allowlist. */
export function parseAdminEmails(raw: string | undefined): string[] {
  return (raw ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isEmailAllowed(email: string | null | undefined, allowlist: string[]): boolean {
  return !!email && allowlist.includes(email.trim().toLowerCase());
}
