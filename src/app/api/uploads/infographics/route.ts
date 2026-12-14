import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { sanitizeUserInfographic } from "@/lib/infographicsDb";
import {
  decodeImageDataUrl,
  ensureBucketDir,
  getBucketFilePath,
  sanitizeSafeId,
} from "@/lib/serverUploads";
import type { InfographicItem } from "@/types/infographic";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface StoredInfographicMeta extends InfographicItem {
  imageFileName?: string;
}

export async function GET() {
  try {
    const dir = await ensureBucketDir("infographics");
    const entries = await fs.readdir(dir);
    const metaFiles = entries.filter((f) => f.endsWith(".meta.json"));

    const items: InfographicItem[] = [];
    for (const file of metaFiles) {
      try {
        const raw = await fs.readFile(path.join(dir, file), "utf8");
        const parsed = JSON.parse(raw) as StoredInfographicMeta;
        if (parsed.imageFileName) {
          parsed.imageDataUrl = `/api/uploads/infographics/${encodeURIComponent(parsed.id)}?image=1&t=${encodeURIComponent(parsed.updatedAt)}`;
        }
        const clean = sanitizeUserInfographic(parsed);
        if (clean) items.push(clean);
      } catch {
        // Ignore broken metadata
      }
    }

    items.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

    return NextResponse.json({
      items,
      storageDir: "user-data/infographics",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load infographics" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as unknown;
    const clean = sanitizeUserInfographic(body);
    if (!clean) {
      return NextResponse.json(
        { error: "Invalid infographic payload" },
        { status: 400 }
      );
    }

    const safeId = sanitizeSafeId(clean.id);
    if (!safeId) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }
    clean.id = safeId;

    const dir = await ensureBucketDir("infographics");
    const metaPath = getBucketFilePath("infographics", `${safeId}.meta.json`);

    let existingMeta: StoredInfographicMeta | null = null;
    try {
      const oldRaw = await fs.readFile(metaPath, "utf8");
      existingMeta = JSON.parse(oldRaw) as StoredInfographicMeta;
    } catch {
      existingMeta = null;
    }

    const toStore: StoredInfographicMeta = { ...clean };

    if (clean.imageDataUrl && clean.imageDataUrl.startsWith("data:image/")) {
      const decoded = decodeImageDataUrl(clean.imageDataUrl);
      if (decoded) {
        const imageFileName = `${safeId}.${decoded.ext}`;
        await fs.writeFile(path.join(dir, imageFileName), decoded.bytes);
        toStore.imageFileName = imageFileName;
        toStore.imageDataUrl = `/api/uploads/infographics/${encodeURIComponent(safeId)}?image=1&t=${encodeURIComponent(clean.updatedAt)}`;
      }
    } else if (
      clean.imageDataUrl &&
      clean.imageDataUrl.startsWith("/api/uploads/infographics/") &&
      existingMeta?.imageFileName
    ) {
      toStore.imageFileName = existingMeta.imageFileName;
    } else if (!clean.imageDataUrl) {
      toStore.imageFileName = undefined;
    }

    await fs.writeFile(metaPath, JSON.stringify(toStore, null, 2), "utf8");

    return NextResponse.json({
      ok: true,
      id: safeId,
      item: toStore,
      storageDir: "user-data/infographics",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save infographic" },
      { status: 500 }
    );
  }
}
