import fs from "node:fs/promises";
import { NextRequest, NextResponse } from "next/server";
import { sanitizePdfNoteMeta } from "@/lib/pdfNotesDb";
import {
  ensureBucketDir,
  getBucketFilePath,
  removeFileIfExists,
  sanitizeSafeId,
} from "@/lib/serverUploads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const safeId = sanitizeSafeId(id);
  if (!safeId) {
    return NextResponse.json({ error: "Invalid PDF id" }, { status: 400 });
  }

  const wantsBinary = req.nextUrl.searchParams.get("binary") === "1";
  try {
    await ensureBucketDir("pdfs");
    if (wantsBinary) {
      const pdfPath = getBucketFilePath("pdfs", `${safeId}.pdf`);
      const buf = await fs.readFile(pdfPath);
      return new NextResponse(new Uint8Array(buf), {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Length": String(buf.byteLength),
          "Cache-Control": "no-store",
        },
      });
    }

    const metaPath = getBucketFilePath("pdfs", `${safeId}.meta.json`);
    const raw = await fs.readFile(metaPath, "utf8");
    const clean = sanitizePdfNoteMeta(JSON.parse(raw));
    if (!clean) {
      return NextResponse.json({ error: "Corrupt PDF metadata" }, { status: 500 });
    }
    return NextResponse.json({ item: clean });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return NextResponse.json({ error: "PDF not found" }, { status: 404 });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to read PDF" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const safeId = sanitizeSafeId(id);
  if (!safeId) {
    return NextResponse.json({ error: "Invalid PDF id" }, { status: 400 });
  }

  try {
    const body = (await req.json()) as unknown;
    const clean = sanitizePdfNoteMeta(body);
    if (!clean) {
      return NextResponse.json({ error: "Invalid metadata" }, { status: 400 });
    }
    clean.id = safeId;

    await ensureBucketDir("pdfs");
    const metaPath = getBucketFilePath("pdfs", `${safeId}.meta.json`);
    await fs.writeFile(metaPath, JSON.stringify(clean, null, 2), "utf8");
    return NextResponse.json({ ok: true, id: safeId });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update metadata" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const safeId = sanitizeSafeId(id);
  if (!safeId) {
    return NextResponse.json({ error: "Invalid PDF id" }, { status: 400 });
  }

  try {
    await ensureBucketDir("pdfs");
    await Promise.all([
      removeFileIfExists(getBucketFilePath("pdfs", `${safeId}.pdf`)),
      removeFileIfExists(getBucketFilePath("pdfs", `${safeId}.meta.json`)),
    ]);
    return NextResponse.json({ ok: true, id: safeId });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete PDF" },
      { status: 500 }
    );
  }
}
