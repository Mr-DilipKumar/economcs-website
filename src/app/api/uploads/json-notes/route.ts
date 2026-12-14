import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { sanitizeJsonNoteRecord } from "@/lib/jsonNotesDb";
import {
  ensureBucketDir,
  getBucketFilePath,
  sanitizeSafeId,
} from "@/lib/serverUploads";
import type { JsonNoteRecord } from "@/types/jsonNote";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const dir = await ensureBucketDir("json-notes");
    const entries = await fs.readdir(dir);
    const items: JsonNoteRecord[] = [];

    for (const file of entries) {
      if (!file.endsWith(".json")) continue;
      try {
        const raw = await fs.readFile(path.join(dir, file), "utf8");
        const clean = sanitizeJsonNoteRecord(JSON.parse(raw));
        if (clean) items.push(clean);
      } catch {
        // Ignore invalid JSON file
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
      storageDir: "user-data/json-notes",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load JSON notes" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      note?: unknown;
      notes?: unknown[];
    };
    const rawList = Array.isArray(body?.notes)
      ? body.notes
      : body?.note
        ? [body.note]
        : [];

    if (rawList.length === 0) {
      return NextResponse.json(
        { error: "Expected 'note' or 'notes' payload" },
        { status: 400 }
      );
    }

    await ensureBucketDir("json-notes");
    const savedIds: string[] = [];

    for (const rawItem of rawList) {
      const clean = sanitizeJsonNoteRecord(rawItem);
      if (!clean) continue;
      const safeId = sanitizeSafeId(clean.id);
      if (!safeId) continue;
      clean.id = safeId;

      const filePath = getBucketFilePath("json-notes", `${safeId}.json`);
      await fs.writeFile(filePath, JSON.stringify(clean, null, 2), "utf8");
      savedIds.push(safeId);
    }

    return NextResponse.json({
      ok: true,
      count: savedIds.length,
      savedIds,
      storageDir: "user-data/json-notes",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save JSON note(s)" },
      { status: 500 }
    );
  }
}
