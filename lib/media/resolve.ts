import { existsSync } from "node:fs";
import path from "node:path";
import type { MediaId } from "@/lib/media/ids";

const MEDIA_DIR = path.join(process.cwd(), "public", "media");
const MEDIA_EXTENSION = ".webp";

/**
 * Server/build-time only: returns the public URL of a media file when it
 * exists on disk, or null so callers can render the gradient placeholder.
 */
export function resolveMediaSrc(id: MediaId): string | null {
  const fileName = `${id}${MEDIA_EXTENSION}`;
  return existsSync(path.join(MEDIA_DIR, fileName)) ? `/media/${fileName}` : null;
}
