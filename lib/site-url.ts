/**
 * Site URL for SEO metadata (metadataBase, robots, sitemap) and auth origins.
 *
 * GUARANTEED-SAFE: every value returned from this module is a URL that
 * `new URL()` can parse. A malformed environment value (missing protocol,
 * quotes, brackets, spaces, a pasted connection string...) can therefore
 * never crash the build again with "TypeError: Invalid URL".
 */

const FALLBACK = "https://laha-initiative.org";

/** A plausible web host: a dotted domain, or localhost for development. */
function looksLikeHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/\.$/, "");
  return h === "localhost" || (h.includes(".") && !h.startsWith("."));
}

/** Parse a raw env value into a URL, or return undefined when unusable. */
function toSafeUrl(raw: string): URL | undefined {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return undefined;
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const u = new URL(withProto);
    // A pasted connection string or secret can still "parse" after the
    // https:// fix-up (e.g. "https://postgresql://user:pass@host/db") but the
    // result is garbage — reject anything without a plausible dotted host.
    if (!looksLikeHost(u.hostname)) return undefined;
    return u;
  } catch {
    return undefined;
  }
}

/**
 * Base URL used for metadataBase / sitemap / OpenGraph.
 * Falls back to the project domain when the env var is unset or malformed.
 */
export function siteUrl(): string {
  const u = toSafeUrl(process.env.NEXT_PUBLIC_SITE_URL ?? "");
  return (u ? u.toString() : FALLBACK).replace(/\/+$/, "");
}

/**
 * Same normalization for auth trusted origins (BETTER_AUTH_URL etc.).
 * Returns only values that really parse as URLs — better-auth calls
 * `new URL()` on them internally, so undefined (its own safe default)
 * beats a value that would throw.
 */
export function normalizeOrigin(value: string | undefined): string | undefined {
  const u = toSafeUrl(value ?? "");
  return u ? u.origin : undefined;
}
