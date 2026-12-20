import sharp from "sharp";

/** Thrown for anything wrong with an uploaded image; the message is safe to show to the admin. */
export class ImageError extends Error {}

/** Refuse decompression bombs: a tiny file can describe a gigantic bitmap. */
export const MAX_INPUT_PIXELS = 40_000_000;
/** Longest side of the stored image. Cards never display more than this. */
export const MAX_OUTPUT_SIDE = 1600;

export interface ProcessedImage {
  data: Buffer;
  mime: "image/webp";
  width: number;
  height: number;
}

/**
 * Decode, validate and re-encode an uploaded image.
 *  - proves the file really decodes (a valid signature alone does not)
 *  - strips ALL metadata (EXIF/GPS location, camera data) and any trailing/polyglot bytes
 *  - applies EXIF rotation, resizes to MAX_OUTPUT_SIDE, stores as WebP
 *    (typically 5-20x smaller than the upload, which speeds up every page that shows it)
 */
export async function processImage(input: Buffer): Promise<ProcessedImage> {
  try {
    const { data, info } = await sharp(input, { limitInputPixels: MAX_INPUT_PIXELS, failOn: "error" })
      .rotate() // honour the EXIF orientation before the metadata is dropped
      .resize({ width: MAX_OUTPUT_SIDE, height: MAX_OUTPUT_SIDE, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });

    return { data, mime: "image/webp", width: info.width, height: info.height };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (/pixel limit|exceeds/i.test(msg)) throw new ImageError("أبعاد الصورة كبيرة جداً.");
    throw new ImageError("الملف تالف أو ليس صورة صالحة.");
  }
}
