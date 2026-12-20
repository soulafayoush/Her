import { test } from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { processImage, ImageError, MAX_OUTPUT_SIDE } from "../lib/image-process.ts";

const solid = (w: number, h: number) => ({ create: { width: w, height: h, channels: 3 as const, background: "#7a3fb0" } });

test("re-encodes any valid image to WebP", async () => {
  const png = await sharp(solid(300, 200)).png().toBuffer();
  const out = await processImage(png);
  assert.equal(out.mime, "image/webp");
  assert.equal(out.data.subarray(8, 12).toString(), "WEBP");
  assert.deepEqual([out.width, out.height], [300, 200]);
});

test("downsizes large images to the maximum side and never enlarges small ones", async () => {
  const big = await sharp(solid(4000, 2000)).jpeg().toBuffer();
  const out = await processImage(big);
  assert.equal(Math.max(out.width, out.height), MAX_OUTPUT_SIDE);
  assert.equal(out.width / out.height, 2);

  const small = await processImage(await sharp(solid(100, 80)).png().toBuffer());
  assert.deepEqual([small.width, small.height], [100, 80]);
});

test("strips EXIF metadata (location, camera, copyright)", async () => {
  const withExif = await sharp(solid(200, 200))
    .jpeg()
    .withExif({ IFD0: { Copyright: "secret-owner", Software: "secret-tool" } })
    .toBuffer();
  assert.ok((await sharp(withExif).metadata()).exif, "fixture should contain EXIF");

  const out = await processImage(withExif);
  assert.equal((await sharp(out.data).metadata()).exif, undefined);
  assert.ok(!out.data.includes(Buffer.from("secret-owner")));
});

test("applies EXIF orientation before dropping it", async () => {
  const rotated = await sharp(solid(300, 100)).jpeg().withMetadata({ orientation: 6 }).toBuffer();
  const out = await processImage(rotated);
  assert.deepEqual([out.width, out.height], [100, 300]);
});

test("a valid signature followed by garbage is rejected", async () => {
  const png = await sharp(solid(50, 50)).png().toBuffer();
  const broken = Buffer.concat([png.subarray(0, 40), Buffer.alloc(200, 7)]);
  await assert.rejects(processImage(broken), ImageError);
});

test("trailing bytes after a valid image are removed (polyglot defence)", async () => {
  const png = await sharp(solid(50, 50)).png().toBuffer();
  const polyglot = Buffer.concat([png, Buffer.from("<script>alert(1)</script>")]);
  const out = await processImage(polyglot);
  assert.ok(!out.data.includes(Buffer.from("<script>")));
});

test("decompression bombs (too many pixels) are rejected", async () => {
  const bomb = await sharp(solid(7000, 7000)).png({ compressionLevel: 9 }).toBuffer(); // 49 MP
  assert.ok(bomb.length < 2 * 1024 * 1024, `fixture is ${bomb.length} bytes: small file, huge bitmap`);
  await assert.rejects(processImage(bomb), /كبيرة جداً/);
});

test("random bytes are rejected with an ImageError", async () => {
  await assert.rejects(processImage(Buffer.from("not an image at all")), ImageError);
});
