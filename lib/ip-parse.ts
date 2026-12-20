/**
 * Pick the client IP from request headers, trusting only what the host sets.
 * - trustedHeaderValue: value of the header named by TRUSTED_IP_HEADER (cannot be spoofed by clients behind your host/CDN)
 * - forwardedFor: x-forwarded-for, read from the RIGHT, skipping `hops` proxies (the left-most value is attacker-controlled)
 */
export function pickClientIp(opts: { trustedHeaderValue?: string | null; forwardedFor?: string | null; hops?: number }): string {
  const trusted = opts.trustedHeaderValue?.split(",")[0]?.trim();
  if (trusted) return trusted;

  if (opts.forwardedFor) {
    const parts = opts.forwardedFor.split(",").map((p) => p.trim()).filter(Boolean);
    const hops = Math.max(1, Math.floor(opts.hops ?? 1));
    const ip = parts[parts.length - hops];
    if (ip) return ip;
  }
  return "unknown";
}
