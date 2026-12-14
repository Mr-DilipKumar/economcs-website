import fs from "node:fs/promises";
import path from "node:path";

export type UploadBucket = "pdfs" | "json-notes" | "infographics";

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

export function decodeImageDataUrl(
  dataUrl: string
): { ext: string; mime: string; bytes: Buffer } | null {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/i.exec(dataUrl);
  if (match) {
    const mime = match[1].toLowerCase();
    const ext =
      mime === "image/png"
        ? "png"
        : mime === "image/jpeg" || mime === "image/jpg"
          ? "jpg"
          : mime === "image/webp"
            ? "webp"
            : mime === "image/gif"
              ? "gif"
              : mime === "image/svg+xml"
                ? "svg"
                : "png";
    return {
      ext,
      mime,
      bytes: Buffer.from(match[2], "base64"),
    };
  }

  // Handle plain/URL-encoded data:image/svg+xml,<svg...
  const svgUtf8 = /^data:(image\/svg\+xml)(?:;charset=[^;,]+)?,(.+)$/i.exec(
    dataUrl
  );
  if (svgUtf8) {
    const decoded = decodeURIComponent(svgUtf8[2]);
    return {
      ext: "svg",
      mime: "image/svg+xml",
      bytes: Buffer.from(decoded, "utf8"),
    };
  }

  return null;
}

export function mimeFromImageExt(ext: string): string {
  const low = ext.toLowerCase();
  if (low === "jpg" || low === "jpeg") return "image/jpeg";
  if (low === "webp") return "image/webp";
  if (low === "gif") return "image/gif";
  if (low === "svg") return "image/svg+xml";
  return "image/png";
}
