import "server-only";
import { headers } from "next/headers";
import { pickClientIp } from "@/lib/ip-parse";

/**
 * Client IP, trusting only what your host sets.
 *  - TRUSTED_IP_HEADER: a header your host/CDN sets and clients cannot spoof
 *    (Cloudflare: cf-connecting-ip, Vercel: x-vercel-forwarded-for, nginx: x-real-ip).
 *  - Otherwise x-forwarded-for is read from the RIGHT, skipping TRUSTED_PROXY_HOPS entries
 *    (default 1). The left-most value is attacker-controlled and is never used.
 */
let warned = false;

export async function getClientIp(): Promise<string> {
  const h = await headers();
  const trustedName = process.env.TRUSTED_IP_HEADER;
  if (!trustedName && !warned && process.env.NODE_ENV === "production") {
    warned = true;
    console.warn(
      "[security] TRUSTED_IP_HEADER is not set: client IPs come from x-forwarded-for (right-most hop). " +
        "Set TRUSTED_IP_HEADER to the header your host/CDN sets (cf-connecting-ip, x-vercel-forwarded-for, x-real-ip)."
    );
  }
  return pickClientIp({
    trustedHeaderValue: trustedName ? h.get(trustedName) : null,
    forwardedFor: h.get("x-forwarded-for"),
    hops: Number(process.env.TRUSTED_PROXY_HOPS ?? 1),
  });
}
