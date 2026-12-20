import "server-only";
import { saveImage, deleteMedia, ImageError } from "@/lib/media";

export type ImageChange =
  | { ok: true; imageId: string | null; replaced: boolean }
  | { ok: false; error: string };

/**
 * One place for the image rules shared by every admin form:
 * new upload wins, "removeImage" clears it, otherwise keep the current image.
 */
export async function resolveImageChange(fd: FormData, currentId: string | null = null): Promise<ImageChange> {
  try {
    const uploaded = await saveImage(fd.get("image"));
    if (uploaded) return { ok: true, imageId: uploaded, replaced: true };
    if (fd.get("removeImage") === "on" && currentId) return { ok: true, imageId: null, replaced: true };
    return { ok: true, imageId: currentId, replaced: false };
  } catch (err) {
    if (err instanceof ImageError) return { ok: false, error: err.message };
    throw err;
  }
}

/**
 * Clean up files after the database write:
 * saved   -> delete the OLD image if it was replaced or removed
 * failed  -> delete the NEW upload so no orphan is left behind
 */
export async function finishImageChange(change: Extract<ImageChange, { ok: true }>, previousId: string | null, saved: boolean) {
  if (!change.replaced) return;
  if (saved) await deleteMedia(previousId);
  else await deleteMedia(change.imageId);
}
