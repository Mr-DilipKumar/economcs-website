import { NextRequest, NextResponse } from "next/server";
import {
  ensureBucketDir,
  getBucketFilePath,
  removeFileIfExists,
  sanitizeSafeId,
} from "@/lib/serverUploads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const safeId = sanitizeSafeId(id);
  if (!safeId) {
    return NextResponse.json({ error: "Invalid note id" }, { status: 400 });
  }

  try {
    await ensureBucketDir("json-notes");
    await removeFileIfExists(getBucketFilePath("json-notes", `${safeId}.json`));
    return NextResponse.json({ ok: true, id: safeId });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete JSON note" },
      { status: 500 }
    );
  }
}
