import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isValidPdfBytes, sanitizePdfNoteMeta } from "@/lib/pdfNotesDb";
import {
  ensureBucketDir,
  getBucketFilePath,
  sanitizeSafeId,
} from "@/lib/serverUploads";
import type { PdfNoteMeta } from "@/types/pdfNote";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const dir = await ensureBucketDir("pdfs");
    const entries = await fs.readdir(dir);
    const metaFiles = entries.filter((f) => f.endsWith(".meta.json"));

    const items: PdfNoteMeta[] = [];
    let totalDiskBytes = 0;

    for (const file of metaFiles) {
      try {
        const raw = await fs.readFile(path.join(dir, file), "utf8");
        const parsed = JSON.parse(raw) as unknown;
        const clean = sanitizePdfNoteMeta(parsed);
        if (!clean) continue;
        const pdfPath = path.join(dir, `${clean.id}.pdf`);
        try {
          const stat = await fs.stat(pdfPath);
          totalDiskBytes += stat.size;
          clean.fileSize = stat.size;
        } catch {
          // Keep stored metadata if binary missing
        }
        items.push(clean);
      } catch {
        // Skip corrupt meta file
      }
    }

    items.sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return (
        new Date(b.lastOpenedAt).getTime() - new Date(a.lastOpenedAt).getTime()
      );
    });

    return NextResponse.json({
      items,
      storageDir: "user-data/pdfs",
      totalDiskBytes,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to read PDF vault" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const metaField = formData.get("meta");
    const fileField = formData.get("file");

    if (typeof metaField !== "string" || !(fileField instanceof Blob)) {
      return NextResponse.json(
        { error: "Expected multipart fields 'meta' and 'file'" },
        { status: 400 }
      );
    }

    const parsedMeta = JSON.parse(metaField) as unknown;
    const cleanMeta = sanitizePdfNoteMeta(parsedMeta);
    if (!cleanMeta) {
      return NextResponse.json(
        { error: "Invalid PDF metadata payload" },
        { status: 400 }
      );
    }

    const safeId = sanitizeSafeId(cleanMeta.id);
    if (!safeId) {
      return NextResponse.json({ error: "Invalid PDF id" }, { status: 400 });
    }
    cleanMeta.id = safeId;

    const arrayBuf = await fileField.arrayBuffer();
    if (!isValidPdfBytes(arrayBuf)) {
      return NextResponse.json(
        { error: "Uploaded file is not a valid %PDF document" },
        { status: 400 }
      );
    }

    cleanMeta.fileSize = arrayBuf.byteLength;
    await ensureBucketDir("pdfs");

    const pdfPath = getBucketFilePath("pdfs", `${safeId}.pdf`);
    const metaPath = getBucketFilePath("pdfs", `${safeId}.meta.json`);

    await fs.writeFile(pdfPath, Buffer.from(arrayBuf));
    await fs.writeFile(metaPath, JSON.stringify(cleanMeta, null, 2), "utf8");

    return NextResponse.json({
      ok: true,
      id: safeId,
      savedPath: `user-data/pdfs/${safeId}.pdf`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save PDF to disk" },
      { status: 500 }
    );
  }
}
