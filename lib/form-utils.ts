/** Result of an admin form submission (shared by every domain) */
export interface FormState {
  message: string;
  errors?: Record<string, string>;
}

export function toErrors(issues: { path: PropertyKey[]; message: string }[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of issues) {
    const key = String(i.path[0] ?? "form");
    if (!out[key]) out[key] = i.message;
  }
  return out;
}

export const isUuid = (v: string) => /^[0-9a-f-]{36}$/i.test(v);

/** Arabic-friendly slug: keeps letters/digits, falls back to a random suffix when empty */
export function slugify(input: string): string {
  const s = input
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return s || `item-${Math.random().toString(36).slice(2, 8)}`;
}

/** Postgres unique violation (drizzle may wrap the driver error in `cause`) */
export function isUniqueViolation(err: unknown): boolean {
  const e = err as { code?: string; cause?: { code?: string } };
  return e?.code === "23505" || e?.cause?.code === "23505";
}

/** A real calendar date in YYYY-MM-DD form. "2024-02-31" matches a regex but is not a date (Postgres would answer 500). */
export function isRealDate(v: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [y, m, d] = v.split("-").map(Number);
  if (y < 1900 || y > 2100) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** Same-site path only: "/courses" yes; "//evil.com", "/\\evil.com", "https://x", "/a b" no. */
export function isInternalPath(v: string): boolean {
  return /^\/(?![/\\])[^\s\\]*$/.test(v);
}

/** Absolute http(s) URL only (never javascript:, data:, mailto: ...). */
export function isHttpUrl(v: string): boolean {
  if (/\s/.test(v)) return false;
  try {
    const u = new URL(v);
    return (u.protocol === "https:" || u.protocol === "http:") && !!u.hostname;
  } catch {
    return false;
  }
}
