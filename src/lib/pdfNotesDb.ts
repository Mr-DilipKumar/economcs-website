import type {
  PdfExamScope,
  PdfHighlight,
  PdfHighlightColor,
  PdfNoteMeta,
  PdfPageBookmark,
  PdfPageNote,
  PdfReadingProgress,
  PdfRectPercent,
  PdfUnitId,
} from "@/types/pdfNote";

const STATIC_HOST = process.env.NEXT_PUBLIC_STATIC_HOST === "1";
const DB_NAME = "arthaprep_pdf_notes_db_v1";
const DB_VERSION = 1;
const STORE_META = "meta";
const STORE_BLOBS = "blobs";

const VALID_UNITS = new Set<PdfUnitId>([
  "microeconomics",
  "macroeconomics",
  "statistics-econometrics",
  "mathematical-methods",
  "indian-economy",
  "public-economics",
  "international-economics",
  "general",
]);

const VALID_HIGHLIGHT_COLORS = new Set<PdfHighlightColor>([
  "yellow",
  "green",
  "blue",
  "pink",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function sanitizePdfUnitId(value: unknown): PdfUnitId {
  if (typeof value === "string" && VALID_UNITS.has(value as PdfUnitId)) {
    return value as PdfUnitId;
  }
  return "general";
}

export function sanitizePdfExamScope(value: unknown): PdfExamScope {
  if (
    value === "all" ||
    value === "cuet-pg" ||
    value === "ugc-net" ||
    value === "cuet-ug" ||
    value === "both"
  ) {
    return value;
  }
  return "all";
}

function sanitizeReadingProgress(raw: unknown): PdfReadingProgress {
  const base: PdfReadingProgress = {
    lastPage: 1,
    maxPageReached: 1,
    zoom: 1.15,
    fitMode: "width",
    rotation: 0,
    viewMode: "flip",
    readerTheme: "paper",
  };
  if (!isRecord(raw)) return base;

  const lastPage =
    typeof raw.lastPage === "number" && Number.isFinite(raw.lastPage) && raw.lastPage >= 1
      ? Math.floor(raw.lastPage)
      : 1;
  const maxPageReached =
    typeof raw.maxPageReached === "number" && Number.isFinite(raw.maxPageReached)
      ? Math.max(lastPage, Math.floor(raw.maxPageReached))
      : lastPage;
  const zoom =
    typeof raw.zoom === "number" && Number.isFinite(raw.zoom)
      ? Math.min(3, Math.max(0.5, raw.zoom))
      : 1.15;
  const fitMode =
    raw.fitMode === "width" || raw.fitMode === "page" || raw.fitMode === "custom"
      ? raw.fitMode
      : "width";
  const rotation =
    raw.rotation === 0 || raw.rotation === 90 || raw.rotation === 180 || raw.rotation === 270
      ? raw.rotation
      : 0;
  const viewMode =
    raw.viewMode === "continuous" || raw.viewMode === "single" || raw.viewMode === "flip"
      ? raw.viewMode
      : "flip";
  const readerTheme =
    raw.readerTheme === "paper" || raw.readerTheme === "sepia" || raw.readerTheme === "night"
      ? raw.readerTheme
      : "paper";

  return {
    lastPage,
    maxPageReached,
    zoom,
    fitMode,
    rotation,
    viewMode,
    readerTheme,
  };
}

function sanitizeRects(raw: unknown): PdfRectPercent[] {
  if (!Array.isArray(raw)) return [];
  const out: PdfRectPercent[] = [];
  for (const r of raw) {
    if (!isRecord(r)) continue;
    const leftPct = typeof r.leftPct === "number" ? r.leftPct : NaN;
    const topPct = typeof r.topPct === "number" ? r.topPct : NaN;
    const widthPct = typeof r.widthPct === "number" ? r.widthPct : NaN;
    const heightPct = typeof r.heightPct === "number" ? r.heightPct : NaN;
    if (
      Number.isFinite(leftPct) &&
      Number.isFinite(topPct) &&
      Number.isFinite(widthPct) &&
      Number.isFinite(heightPct) &&
      widthPct > 0 &&
      heightPct > 0
    ) {
      out.push({ leftPct, topPct, widthPct, heightPct });
    }
  }
  return out.slice(0, 64);
}

function sanitizeBookmarks(raw: unknown): PdfPageBookmark[] {
  if (!Array.isArray(raw)) return [];
  const out: PdfPageBookmark[] = [];
  for (const b of raw) {
    if (!isRecord(b) || typeof b.id !== "string" || typeof b.page !== "number") continue;
    out.push({
      id: b.id,
      page: Math.max(1, Math.floor(b.page)),
      label: typeof b.label === "string" && b.label.trim() ? b.label.trim() : `Page ${b.page}`,
      createdAt: typeof b.createdAt === "string" ? b.createdAt : new Date().toISOString(),
    });
  }
  return out.sort((a, b) => a.page - b.page);
}

function sanitizeHighlights(raw: unknown): PdfHighlight[] {
  if (!Array.isArray(raw)) return [];
  const out: PdfHighlight[] = [];
  for (const h of raw) {
    if (!isRecord(h) || typeof h.id !== "string" || typeof h.page !== "number") continue;
    const rects = sanitizeRects(h.rects);
    if (rects.length === 0) continue;
    const color =
      typeof h.color === "string" && VALID_HIGHLIGHT_COLORS.has(h.color as PdfHighlightColor)
        ? (h.color as PdfHighlightColor)
        : "yellow";
    out.push({
      id: h.id,
      page: Math.max(1, Math.floor(h.page)),
      quote: typeof h.quote === "string" ? h.quote : "",
      color,
      rects,
      note: typeof h.note === "string" && h.note.trim() ? h.note : undefined,
      createdAt: typeof h.createdAt === "string" ? h.createdAt : new Date().toISOString(),
    });
  }
  return out.sort((a, b) => a.page - b.page);
}

function sanitizePageNotes(raw: unknown): PdfPageNote[] {
  if (!Array.isArray(raw)) return [];
  const out: PdfPageNote[] = [];
  for (const n of raw) {
    if (!isRecord(n) || typeof n.id !== "string" || typeof n.page !== "number") continue;
    const content = typeof n.content === "string" ? n.content : "";
    const title = typeof n.title === "string" ? n.title.trim() : "";
    if (!content.trim() && !title) continue;
    out.push({
      id: n.id,
      page: Math.max(1, Math.floor(n.page)),
      title: title || `Note on Page ${Math.max(1, Math.floor(n.page))}`,
      content,
      tags: Array.isArray(n.tags)
        ? n.tags.filter((t): t is string => typeof t === "string").map((t) => t.trim()).filter(Boolean)
        : [],
      createdAt: typeof n.createdAt === "string" ? n.createdAt : new Date().toISOString(),
      updatedAt: typeof n.updatedAt === "string" ? n.updatedAt : new Date().toISOString(),
    });
  }
  return out.sort((a, b) => a.page - b.page);
}

export function sanitizePdfNoteMeta(raw: unknown): PdfNoteMeta | null {
  if (!isRecord(raw) || typeof raw.id !== "string" || typeof raw.title !== "string") {
    return null;
  }
  const title = raw.title.trim();
  if (!title) return null;

  const now = new Date().toISOString();
  const folder =
    typeof raw.folder === "string" && raw.folder.trim() ? raw.folder.trim() : "General Notes";

  return {
    id: raw.id,
    title,
    fileName:
      typeof raw.fileName === "string" && raw.fileName.trim()
        ? raw.fileName.trim()
        : `${title}.pdf`,
    fileSize: typeof raw.fileSize === "number" && raw.fileSize >= 0 ? raw.fileSize : 0,
    fileHash: typeof raw.fileHash === "string" ? raw.fileHash : raw.id,
    pageCount:
      typeof raw.pageCount === "number" && raw.pageCount >= 1
        ? Math.floor(raw.pageCount)
        : 1,
    unitId: sanitizePdfUnitId(raw.unitId),
    examScope: sanitizePdfExamScope(raw.examScope),
    folder,
    tags: Array.isArray(raw.tags)
      ? raw.tags
          .filter((t): t is string => typeof t === "string")
          .map((t) => t.trim())
          .filter(Boolean)
          .slice(0, 15)
      : [],
    starred: Boolean(raw.starred),
    pinned: Boolean(raw.pinned),
    thumbnailDataUrl:
      typeof raw.thumbnailDataUrl === "string" &&
      raw.thumbnailDataUrl.startsWith("data:image/")
        ? raw.thumbnailDataUrl
        : undefined,
    extractedTextByPage: Array.isArray(raw.extractedTextByPage)
      ? raw.extractedTextByPage.map((s) => (typeof s === "string" ? s : ""))
      : undefined,
    textIndexedAt: typeof raw.textIndexedAt === "string" ? raw.textIndexedAt : undefined,
    readingProgress: sanitizeReadingProgress(raw.readingProgress),
    bookmarks: sanitizeBookmarks(raw.bookmarks),
    highlights: sanitizeHighlights(raw.highlights),
    pageNotes: sanitizePageNotes(raw.pageNotes),
    createdAt: typeof raw.createdAt === "string" ? raw.createdAt : now,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : now,
    lastOpenedAt: typeof raw.lastOpenedAt === "string" ? raw.lastOpenedAt : now,
  };
}

function openDatabase(): Promise<IDBDatabase | null> {
  if (typeof window === "undefined" || !("indexedDB" in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_META)) {
          db.createObjectStore(STORE_META, { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains(STORE_BLOBS)) {
          db.createObjectStore(STORE_BLOBS, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.storage?.persist) {
    return false;
  }
  try {
    const already = await navigator.storage.persisted?.();
    if (already) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export async function getStorageEstimate(): Promise<{
  usageBytes: number;
  quotaBytes: number;
  persisted: boolean;
} | null> {
  if (typeof navigator === "undefined" || !navigator.storage?.estimate) {
    return null;
  }
  try {
    const [est, persisted] = await Promise.all([
      navigator.storage.estimate(),
      navigator.storage.persisted ? navigator.storage.persisted() : Promise.resolve(false),
    ]);
    return {
      usageBytes: est.usage ?? 0,
      quotaBytes: est.quota ?? 0,
      persisted: Boolean(persisted),
    };
  } catch {
    return null;
  }
}

export function isValidPdfBytes(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 8) return false;
  const headLen = Math.min(1024, buffer.byteLength);
  const bytes = new Uint8Array(buffer, 0, headLen);
  let header = "";
  for (let i = 0; i < headLen; i++) {
    header += String.fromCharCode(bytes[i]);
  }
  return header.includes("%PDF-");
}

export async function computeFileFingerprint(buffer: ArrayBuffer): Promise<string> {
  if (typeof crypto !== "undefined" && crypto.subtle?.digest) {
    try {
      const hashBuf = await crypto.subtle.digest("SHA-256", buffer);
      return Array.from(new Uint8Array(hashBuf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // Fallback on insecure context or restricted subtle crypto
    }
  }
  // Deterministic FNV-1a sampled hash fallback for HTTP LAN contexts
  const bytes = new Uint8Array(buffer);
  let h1 = 0x811c9dc5;
  const step = Math.max(1, Math.floor(bytes.length / 4096));
  for (let i = 0; i < bytes.length; i += step) {
    h1 ^= bytes[i];
    h1 = Math.imul(h1, 0x01000193);
  }
  return `fnv-${bytes.length}-${(h1 >>> 0).toString(16)}`;
}

async function loadLocalPdfNoteMetas(): Promise<PdfNoteMeta[]> {
  const db = await openDatabase();
  if (!db) return [];
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_META, "readonly");
      const req = tx.objectStore(STORE_META).getAll();
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? req.result : [];
        const clean = list
          .map((item) => sanitizePdfNoteMeta(item))
          .filter((item): item is PdfNoteMeta => item !== null)
          .sort((a, b) => {
            if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
            return (
              new Date(b.lastOpenedAt).getTime() - new Date(a.lastOpenedAt).getTime()
            );
          });
        db.close();
        resolve(clean);
      };
      req.onerror = () => {
        db.close();
        resolve([]);
      };
    } catch {
      db.close();
      resolve([]);
    }
  });
}

async function loadLocalPdfBinary(id: string): Promise<ArrayBuffer | null> {
  const db = await openDatabase();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_BLOBS, "readonly");
      const req = tx.objectStore(STORE_BLOBS).get(id);
      req.onsuccess = () => {
        const record = req.result as { id: string; data?: ArrayBuffer } | undefined;
        db.close();
        resolve(record?.data instanceof ArrayBuffer ? record.data : null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

async function saveLocalUploadedPdfNote(
  meta: PdfNoteMeta,
  buffer: ArrayBuffer
): Promise<boolean> {
  const db = await openDatabase();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction([STORE_META, STORE_BLOBS], "readwrite");
      tx.objectStore(STORE_META).put(meta);
      tx.objectStore(STORE_BLOBS).put({ id: meta.id, data: buffer });
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

async function cacheLocalPdfBinary(id: string, buffer: ArrayBuffer): Promise<void> {
  const db = await openDatabase();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_BLOBS, "readwrite");
      tx.objectStore(STORE_BLOBS).put({ id, data: buffer });
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

async function upsertLocalPdfNoteMeta(meta: PdfNoteMeta): Promise<boolean> {
  const db = await openDatabase();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_META, "readwrite");
      tx.objectStore(STORE_META).put(meta);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

async function deleteLocalPdfNote(id: string): Promise<boolean> {
  const db = await openDatabase();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction([STORE_META, STORE_BLOBS], "readwrite");
      tx.objectStore(STORE_META).delete(id);
      tx.objectStore(STORE_BLOBS).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

async function uploadPdfToServer(
  meta: PdfNoteMeta,
  buffer: ArrayBuffer
): Promise<boolean> {
  const formData = new FormData();
  formData.append("meta", JSON.stringify(meta));
  formData.append(
    "file",
    new Blob([buffer], { type: "application/pdf" }),
    meta.fileName || `${meta.id}.pdf`
  );
  const res = await fetch("/api/uploads/pdfs", {
    method: "POST",
    body: formData,
  });
  return res.ok;
}

export async function loadAllPdfNoteMetas(): Promise<PdfNoteMeta[]> {
  const localMetas = await loadLocalPdfNoteMetas();
  if (STATIC_HOST || typeof window === "undefined" || typeof fetch !== "function") {
    return localMetas;
  }

  try {
    const res = await fetch("/api/uploads/pdfs", { cache: "no-store" });
    if (!res.ok) return localMetas;
    const data = (await res.json()) as { items?: unknown[] };
    const serverMetas = Array.isArray(data.items)
      ? data.items
          .map((item) => sanitizePdfNoteMeta(item))
          .filter((item): item is PdfNoteMeta => item !== null)
      : [];

    const byId = new Map<string, PdfNoteMeta>(serverMetas.map((m) => [m.id, m]));
    // Auto-migrate any existing IndexedDB PDFs + binaries into user-data/pdfs on disk
    for (const localMeta of localMetas) {
      if (!byId.has(localMeta.id)) {
        try {
          const localBin = await loadLocalPdfBinary(localMeta.id);
          if (localBin && localBin.byteLength > 0) {
            await uploadPdfToServer(localMeta, localBin);
          }
        } catch {
          // Retain local item in returned list if migration fails
        }
        byId.set(localMeta.id, localMeta);
      }
    }

    return Array.from(byId.values()).sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return new Date(b.lastOpenedAt).getTime() - new Date(a.lastOpenedAt).getTime();
    });
  } catch {
    return localMetas;
  }
}

export async function loadPdfBinary(id: string): Promise<ArrayBuffer | null> {
  const local = await loadLocalPdfBinary(id);
  if (local && local.byteLength > 0) {
    return local;
  }
  if (STATIC_HOST || typeof window === "undefined" || typeof fetch !== "function") {
    return null;
  }
  try {
    const res = await fetch(
      `/api/uploads/pdfs/${encodeURIComponent(id)}?binary=1`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    if (buf.byteLength > 0) {
      await cacheLocalPdfBinary(id, buf);
      return buf;
    }
    return null;
  } catch {
    return null;
  }
}

export async function saveUploadedPdfNote(
  meta: PdfNoteMeta,
  buffer: ArrayBuffer
): Promise<boolean> {
  const localOk = await saveLocalUploadedPdfNote(meta, buffer);
  if (STATIC_HOST || typeof window === "undefined" || typeof fetch !== "function") {
    return localOk;
  }
  try {
    const serverOk = await uploadPdfToServer(meta, buffer);
    return serverOk || localOk;
  } catch {
    return localOk;
  }
}

export async function upsertPdfNoteMeta(meta: PdfNoteMeta): Promise<boolean> {
  const localOk = await upsertLocalPdfNoteMeta(meta);
  if (STATIC_HOST || typeof window === "undefined" || typeof fetch !== "function") {
    return localOk;
  }
  try {
    const res = await fetch(`/api/uploads/pdfs/${encodeURIComponent(meta.id)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(meta),
    });
    if (res.ok) return true;
    if (res.status === 404) {
      const localBin = await loadLocalPdfBinary(meta.id);
      if (localBin && localBin.byteLength > 0) {
        const uploaded = await uploadPdfToServer(meta, localBin);
        if (uploaded) return true;
      }
    }
    return localOk;
  } catch {
    return localOk;
  }
}

export async function deletePdfNote(id: string): Promise<boolean> {
  const localOk = await deleteLocalPdfNote(id);
  if (STATIC_HOST || typeof window === "undefined" || typeof fetch !== "function") {
    return localOk;
  }
  try {
    const res = await fetch(`/api/uploads/pdfs/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    return res.ok || localOk;
  } catch {
    return localOk;
  }
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function exportPdfStudyMarkdown(meta: PdfNoteMeta): string {
  const lines: string[] = [
    `# ${meta.title}`,
    "",
    `- **Source PDF:** ${meta.fileName} (${meta.pageCount} pages, ${formatBytes(meta.fileSize)})`,
    `- **Folder:** ${meta.folder}`,
    `- **Unit:** ${meta.unitId} | **Exam:** ${meta.examScope}`,
    meta.tags.length > 0 ? `- **Tags:** ${meta.tags.join(", ")}` : "- **Tags:** None",
    `- **Reading Progress:** Page ${meta.readingProgress.lastPage} / ${meta.pageCount}`,
    "",
  ];

  if (meta.bookmarks.length > 0) {
    lines.push("## Page Bookmarks", "");
    for (const bm of meta.bookmarks) {
      lines.push(`- **p.${bm.page}** — ${bm.label}`);
    }
    lines.push("");
  }

  if (meta.highlights.length > 0) {
    lines.push("## Highlighted Excerpts", "");
    for (const hl of meta.highlights) {
      lines.push(`### Page ${hl.page} (${hl.color.toUpperCase()})`);
      lines.push(`> ${hl.quote || "(Selected region highlight)"}`);
      if (hl.note) {
        lines.push("", `**Annotation:** ${hl.note}`);
      }
      lines.push("");
    }
  }

  if (meta.pageNotes.length > 0) {
    lines.push("## Study Companion Notes", "");
    for (const note of meta.pageNotes) {
      lines.push(`### [Page ${note.page}] ${note.title}`);
      if (note.tags.length > 0) {
        lines.push(`*Tags: ${note.tags.join(", ")}*`, "");
      }
      lines.push(note.content, "");
    }
  }

  return lines.join("\n");
}

export function exportPdfAnnotationsBackupJson(metas: PdfNoteMeta[]): string {
  const compact = metas.map((m) => ({
    id: m.id,
    fileHash: m.fileHash,
    title: m.title,
    fileName: m.fileName,
    unitId: m.unitId,
    examScope: m.examScope,
    folder: m.folder,
    tags: m.tags,
    starred: m.starred,
    pinned: m.pinned,
    readingProgress: m.readingProgress,
    bookmarks: m.bookmarks,
    highlights: m.highlights,
    pageNotes: m.pageNotes,
    updatedAt: m.updatedAt,
  }));
  return JSON.stringify(
    {
      app: "EconPrep PDF Notes Annotations Backup",
      exportedAt: new Date().toISOString(),
      count: compact.length,
      items: compact,
    },
    null,
    2
  );
}

/**
 * Generates a lightweight, valid 2-page COQP10 Economics Revision PDF in memory
 * so users can immediately test highlighting, bookmarking, text search, and notes.
 */
export function buildSampleEconomicsPdfBytes(): Uint8Array {
  const esc = (s: string) =>
    s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

  const buildPageStream = (
    heading: string,
    subhead: string,
    sections: Array<{ title: string; bullets: string[] }>,
    pageTag: string
  ) => {
    const ops: string[] = [];
    // Top header band
    ops.push("0.22 0.25 0.58 rg 36 742 523 58 re f");
    ops.push("BT /F2 16 Tf 1 1 1 rg 52 775 Td (" + esc(heading) + ") Tj ET");
    ops.push("BT /F1 10 Tf 0.88 0.90 1 rg 52 756 Td (" + esc(subhead) + ") Tj ET");

    let y = 710;
    for (const sec of sections) {
      ops.push(`0.94 0.96 0.99 rg 42 ${y - 6} 511 20 re f`);
      ops.push(`BT /F2 12 Tf 0.12 0.20 0.45 rg 50 ${y} Td (${esc(sec.title)}) Tj ET`);
      y -= 24;
      for (const b of sec.bullets) {
        ops.push(`BT /F1 10.5 Tf 0.12 0.15 0.22 rg 56 ${y} Td (${esc(b)}) Tj ET`);
        y -= 18;
      }
      y -= 10;
    }

    ops.push(`BT /F1 9 Tf 0.45 0.48 0.55 rg 48 34 Td (${esc(pageTag)}) Tj ET`);
    return ops.join("\n");
  };

  const page1Stream = buildPageStream(
    "CUET PG Economics (COQP10) — Rapid Formula Sheet",
    "Sample Revision PDF | Microeconomics, Demand, Production & Market Structures",
    [
      {
        title: "1. Consumer Choice & Slutsky / Hicks Decomposition",
        bullets: [
          "- Interior Optimum: MRS_xy = MU_x / MU_y = P_x / P_y (diminishing MRS ensures convexity).",
          "- Slutsky Equation: dX_i / dP_j = (dX_i / dP_j)|u=const - X_j * (dX_i / dM).",
          "- Giffen Paradox: Good is strongly inferior (income effect < 0) and outweighs SE.",
          "- Cobb-Douglas U(x,y) = x^a y^(1-a): Expenditure shares fixed at a and (1-a).",
        ],
      },
      {
        title: "2. Production, Returns to Scale & Cost Curves",
        bullets: [
          "- Euler Theorem (CRS): L * MP_L + K * MP_K = Q; factor shares equal exponents a, b.",
          "- CES Production Function: Q = A [ d*K^(-r) + (1-d)*L^(-r) ]^(-v/r); sigma = 1/(1+r).",
          "- Short-Run Cost Relationship: SMC intersects AVC and SAC at their minimum points.",
          "- Shephard Lemma: Hicksian demand and factor demand via partial derivative of Cost.",
        ],
      },
      {
        title: "3. Market Structures & Welfare Economics",
        bullets: [
          "- Lerner Index of Monopoly Power: L = (P - MC) / P = -1 / e_d (inverse of elasticity).",
          "- Cournot Duopoly (n symmetrical firms): Industry output = n/(n+1) * Competitive Output.",
          "- First Welfare Theorem: Competitive equilibrium is Pareto efficient without externalities.",
          "- Pigouvian Corrective Tax: t* = Marginal External Damage evaluated at social optimum.",
        ],
      },
    ],
    "EconPrep COQP10 Notes Studio · Page 1 of 2"
  );

  const page2Stream = buildPageStream(
    "Macroeconomics, Open Economy & Public Finance Blueprint",
    "Sample Revision PDF | IS-LM, Mundell-Fleming, Multipliers & RBI Aggregates",
    [
      {
        title: "4. Keynesian Income Determination & Multipliers",
        bullets: [
          "- Simple Multiplier: k = 1 / (1 - c) = 1 / s; Tax Multiplier: -c / (1 - c).",
          "- Proportional Tax Multiplier: k_G = 1 / [1 - c(1 - t)]; Balanced Budget Multiplier = 1.",
          "- Paradox of Thrift: Higher saving propensity reduces equilibrium output unless I rises.",
          "- IS Slope flattens when interest sensitivity of investment (b) or multiplier rises.",
        ],
      },
      {
        title: "5. Monetary Economics & Liquidity Trap",
        bullets: [
          "- Liquidity Trap: Speculative money demand infinite at low r; monetary policy ineffective.",
          "- High-Powered Money Multiplier: m = (1 + cu) / (cu + rr + er); limits credit expansion.",
          "- M1 = CU + DD; M2 = M1 + Post Office Savings; M3 = M1 + Net Time Deposits (Broad Money).",
          "- Quantity Theory (Fisher Identity): M * V = P * T; neutrality of money in long run.",
        ],
      },
      {
        title: "6. Open Economy (Mundell-Fleming) & BoP Conventions",
        bullets: [
          "- NCERT BoP Accounting: Current + Capital + Errors & Omissions + Reserve Change = 0.",
          "- BoP Surplus implies Overall Balance > 0 and Official Reserve Increase (Reserve Change < 0).",
          "- Floating Rate + Perfect Capital Mobility: Fiscal policy crowded out; Monetary effective.",
          "- Fixed Rate + Perfect Capital Mobility: Monetary policy lost; Fiscal policy fully effective.",
        ],
      },
    ],
    "EconPrep COQP10 Notes Studio · Page 2 of 2"
  );

  const objects: string[] = [];
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push("2 0 obj\n<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>\nendobj\n");
  objects.push(
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 7 0 R >>\nendobj\n"
  );
  objects.push(
    "4 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 8 0 R >>\nendobj\n"
  );
  objects.push(
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  );
  objects.push(
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n"
  );
  objects.push(
    `7 0 obj\n<< /Length ${page1Stream.length} >>\nstream\n${page1Stream}\nendstream\nendobj\n`
  );
  objects.push(
    `8 0 obj\n<< /Length ${page2Stream.length} >>\nstream\n${page2Stream}\nendstream\nendobj\n`
  );

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  const out = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) {
    out[i] = pdf.charCodeAt(i) & 0xff;
  }
  return out;
}
