import { test } from "node:test";
import assert from "node:assert/strict";
import { pickClientIp } from "../lib/ip-parse.ts";

test("trusted host header wins over x-forwarded-for", () => {
  assert.equal(pickClientIp({ trustedHeaderValue: "203.0.113.9", forwardedFor: "1.1.1.1, 2.2.2.2" }), "203.0.113.9");
});

test("a spoofed left-most x-forwarded-for entry is ignored (one trusted proxy)", () => {
  // attacker sends "6.6.6.6"; the proxy appends the real address
  assert.equal(pickClientIp({ forwardedFor: "6.6.6.6, 198.51.100.4" }), "198.51.100.4");
});

test("hops skips extra trusted proxies from the right", () => {
  assert.equal(pickClientIp({ forwardedFor: "6.6.6.6, 198.51.100.4, 10.0.0.1", hops: 2 }), "198.51.100.4");
});

test("falls back to unknown instead of trusting garbage", () => {
  assert.equal(pickClientIp({}), "unknown");
  assert.equal(pickClientIp({ forwardedFor: "", hops: 1 }), "unknown");
  assert.equal(pickClientIp({ forwardedFor: "1.1.1.1", hops: 5 }), "unknown");
});
