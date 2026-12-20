import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { media } from "@/db/schema";
import { sniffImageType } from "@/lib/image-sniff";
import { processImage, ImageError } from "@/lib/image-process";

export { ImageError };

export const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

/**
 * Store an uploaded image and return its media id.
 * Returns null when no file was chosen. Throws ImageError for invalid files.
 */
export async function saveImage(file: FormDataEntryValue | null): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > MAX_IMAGE_BYTES) throw new ImageError("حجم الصورة يجب ألا يتجاوز 2 ميغابايت.");

  const buf = Buffer.from(await file.arrayBuffer());
  const mime = sniffImageType(buf); // cheap first gate (also keeps SVG out: sharp would accept it)
  if (!mime) throw new ImageError("الصورة يجب أن تكون JPG أو PNG أو WebP.");

  // Decode + re-encode: verifies the file is a real image, strips metadata, resizes, converts to WebP
  const processed = await processImage(buf);
  const [row] = await db
    .insert(media)
    .values({ mimeType: processed.mime, size: processed.data.length, data: processed.data })
    .returning({ id: media.id });
  return row.id;
}

export async function deleteMedia(id: string | null | undefined) {
  if (!id) return;
  await db.delete(media).where(eq(media.id, id));
}

export const imageUrl = (id: string | null | undefined) => (id ? `/api/media/${id}` : "");
