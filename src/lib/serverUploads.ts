import fs from "node:fs/promises";
import path from "node:path";

export type UploadBucket = "pdfs" | "json-notes";

const USER_DATA_ROOT = path.resolve(process.cwd(), "user-data");

export function sanitizeSafeId(rawId: string): string | null {
  const trimmed = rawId.trim();
  if (!/^[a-zA-Z0-9_-]{1,120}$/.test(trimmed)) {
    return null;
  }
  return trimmed;
}

export async function ensureBucketDir(bucket: UploadBucket): Promise<string> {
  const dir = path.join(USER_DATA_ROOT, bucket);
  await fs.mkdir(dir, { recursive: true });
  return dir;
}

export function getBucketFilePath(
  bucket: UploadBucket,
  fileName: string
): string {
  return path.join(USER_DATA_ROOT, bucket, fileName);
}

export async function removeFileIfExists(filePath: string): Promise<void> {
  try {
    await fs.unlink(filePath);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code !== "ENOENT") {
      throw err;
    }
  }
}

