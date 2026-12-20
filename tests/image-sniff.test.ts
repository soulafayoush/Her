import { test } from "node:test";
import assert from "node:assert/strict";
import { sniffImageType } from "../lib/image-sniff.ts";

const bytes = (...b: number[]) => Uint8Array.from([...b, ...new Array(20).fill(0)]);
const ascii = (s: string) => [...s].map((c) => c.charCodeAt(0));

test("accepts real JPEG, PNG and WebP signatures", () => {
  assert.equal(sniffImageType(bytes(0xff, 0xd8, 0xff, 0xe0)), "image/jpeg");
  assert.equal(sniffImageType(bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)), "image/png");
  assert.equal(sniffImageType(Uint8Array.from([...ascii("RIFF"), 1, 2, 3, 4, ...ascii("WEBP"), 0, 0])), "image/webp");
});

test("rejects SVG even when it claims to be an image", () => {
  const svg = Uint8Array.from(ascii('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'));
  assert.equal(sniffImageType(svg), null);
});

test("rejects HTML, GIF, empty and truncated input", () => {
  assert.equal(sniffImageType(Uint8Array.from(ascii("<html><body>hi</body></html>"))), null);
  assert.equal(sniffImageType(Uint8Array.from([...ascii("GIF89a"), ...new Array(20).fill(0)])), null);
  assert.equal(sniffImageType(new Uint8Array(0)), null);
  assert.equal(sniffImageType(Uint8Array.from([0xff, 0xd8, 0xff])), null);
});

test("RIFF files that are not WebP (e.g. WAV) are rejected", () => {
  assert.equal(sniffImageType(Uint8Array.from([...ascii("RIFF"), 1, 2, 3, 4, ...ascii("WAVE"), 0, 0])), null);
});
