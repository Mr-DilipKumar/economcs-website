import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import {
  ensureBucketDir,
  getBucketFilePath,
  mimeFromImageExt,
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
    return NextResponse.json({ error: "Invalid infographic id" }, { status: 400 });
  }

  try {
    const dir = await ensureBucketDir("infographics");
    const metaRaw = await fs.readFile(
      path.join(dir, `${safeId}.meta.json`),
      "utf8"
    );
    const meta = JSON.parse(metaRaw) as { imageFileName?: string };

    if (req.nextUrl.searchParams.get("image") === "1" && meta.imageFileName) {
      const safeName = path.basename(meta.imageFileName);
      const bytes = await fs.readFile(path.join(dir, safeName));
      const ext = path.extname(safeName).replace(/^\./, "");
      return new NextResponse(new Uint8Array(bytes), {
        status: 200,
        headers: {
          "Content-Type": mimeFromImageExt(ext),
          "Content-Length": String(bytes.byteLength),
          "Cache-Control": "no-store",
        },
      });
    }

    return NextResponse.json({ item: meta });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return NextResponse.json({ error: "Infographic not found" }, { status: 404 });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to read infographic" },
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
    return NextResponse.json({ error: "Invalid infographic id" }, { status: 400 });
  }

  try {
    const dir = await ensureBucketDir("infographics");
    const metaPath = getBucketFilePath("infographics", `${safeId}.meta.json`);
    try {
      const raw = await fs.readFile(metaPath, "utf8");
      const meta = JSON.parse(raw) as { imageFileName?: string };
      if (meta.imageFileName) {
        await removeFileIfExists(path.join(dir, path.basename(meta.imageFileName)));
      }
    } catch {
      // Ignore if meta doesn't exist
    }
    await removeFileIfExists(metaPath);
    return NextResponse.json({ ok: true, id: safeId });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete infographic" },
      { status: 500 }
    );
  }
}
