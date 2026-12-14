import type {
  InfographicExamScope,
  InfographicItem,
  InfographicKind,
  InfographicUnitId,
} from "@/types/infographic";

const DB_NAME = "arthaprep_infographics_db_v1";
const DB_VERSION = 1;
const STORE_ITEMS = "infographics";
const STORE_META = "meta";
const FALLBACK_STORAGE_KEY = "arthaprep_infographics_fallback_v1";
const STARRED_BUILTIN_KEY = "arthaprep_starred_builtin_infographics_v1";

const VALID_UNITS = new Set<InfographicUnitId>([
  "microeconomics",
  "macroeconomics",
  "statistics-econometrics",
  "mathematical-methods",
  "indian-economy",
  "public-economics",
  "international-economics",
  "general",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeUnitId(value: unknown): InfographicUnitId {
  if (typeof value === "string" && VALID_UNITS.has(value as InfographicUnitId)) {
    return value as InfographicUnitId;
  }
  return "general";
}

function sanitizeExamScope(value: unknown): InfographicExamScope {
  if (value === "cuet-pg" || value === "ugc-net" || value === "both") {
    return value;
  }
  return "both";
}

function sanitizeKind(value: unknown): InfographicKind {
  if (value === "image" || value === "note-board") {
    return value;
  }
  return "note-board";
}

export function sanitizeUserInfographic(raw: unknown): InfographicItem | null {
  if (!isRecord(raw) || typeof raw.id !== "string" || typeof raw.title !== "string") {
    return null;
  }
  const title = raw.title.trim();
  if (!title) return null;

  const imageDataUrl =
    typeof raw.imageDataUrl === "string" &&
    (raw.imageDataUrl.startsWith("data:image/") ||
      raw.imageDataUrl.startsWith("/api/uploads/infographics/"))
      ? raw.imageDataUrl
      : undefined;

  const tags = Array.isArray(raw.tags)
    ? raw.tags
        .filter((t): t is string => typeof t === "string")
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 12)
    : [];

  return {
    id: raw.id,
    kind: imageDataUrl ? "image" : sanitizeKind(raw.kind),
    title,
    unitId: sanitizeUnitId(raw.unitId),
    examScope: sanitizeExamScope(raw.examScope),
    tags,
    notes: typeof raw.notes === "string" ? raw.notes : "",
    imageDataUrl,
    accentHex: typeof raw.accentHex === "string" ? raw.accentHex : undefined,
    sourceLabel:
      typeof raw.sourceLabel === "string" && raw.sourceLabel.trim()
        ? raw.sourceLabel.trim()
        : undefined,
    starred: Boolean(raw.starred),
    createdAt:
      typeof raw.createdAt === "string" ? raw.createdAt : new Date().toISOString(),
    updatedAt:
      typeof raw.updatedAt === "string" ? raw.updatedAt : new Date().toISOString(),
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
        if (!db.objectStoreNames.contains(STORE_ITEMS)) {
          db.createObjectStore(STORE_ITEMS, { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains(STORE_META)) {
          db.createObjectStore(STORE_META, { keyPath: "key" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function loadFallbackItems(): InfographicItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FALLBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => sanitizeUserInfographic(item))
      .filter((item): item is InfographicItem => item !== null);
  } catch {
    return [];
  }
}

function saveFallbackItems(items: InfographicItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore localStorage quota overflow
  }
}

async function loadLocalUserInfographics(): Promise<InfographicItem[]> {
  const db = await openDatabase();
  if (!db) {
    return loadFallbackItems();
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_ITEMS, "readonly");
      const store = tx.objectStore(STORE_ITEMS);
      const req = store.getAll();
      req.onsuccess = () => {
        const rawList = Array.isArray(req.result) ? req.result : [];
        const sanitized = rawList
          .map((item) => sanitizeUserInfographic(item))
          .filter((item): item is InfographicItem => item !== null)
          .sort(
            (a, b) =>
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
        db.close();
        resolve(sanitized);
      };
      req.onerror = () => {
        db.close();
        resolve(loadFallbackItems());
      };
    } catch {
      db.close();
      resolve(loadFallbackItems());
    }
  });
}

async function upsertLocalUserInfographic(item: InfographicItem): Promise<boolean> {
  const db = await openDatabase();
  if (!db) {
    const existing = loadFallbackItems().filter((x) => x.id !== item.id);
    saveFallbackItems([item, ...existing]);
    return true;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_ITEMS, "readwrite");
      tx.objectStore(STORE_ITEMS).put(item);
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

async function deleteLocalUserInfographic(id: string): Promise<boolean> {
  const db = await openDatabase();
  if (!db) {
    const next = loadFallbackItems().filter((x) => x.id !== id);
    saveFallbackItems(next);
    return true;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_ITEMS, "readwrite");
      tx.objectStore(STORE_ITEMS).delete(id);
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

export async function loadAllUserInfographics(): Promise<InfographicItem[]> {
  const localItems = await loadLocalUserInfographics();
  if (typeof window === "undefined" || typeof fetch !== "function") {
    return localItems;
  }

  try {
    const res = await fetch("/api/uploads/infographics", { cache: "no-store" });
    if (!res.ok) return localItems;
    const data = (await res.json()) as { items?: unknown[] };
    const serverItems = Array.isArray(data.items)
      ? data.items
          .map((item) => sanitizeUserInfographic(item))
          .filter((item): item is InfographicItem => item !== null)
      : [];

    const byId = new Map<string, InfographicItem>(serverItems.map((i) => [i.id, i]));
    // Auto-migrate any items previously saved only in IndexedDB into webapp disk folder
    for (const localItem of localItems) {
      if (!byId.has(localItem.id)) {
        try {
          const pushRes = await fetch("/api/uploads/infographics", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(localItem),
          });
          if (pushRes.ok) {
            const pushed = (await pushRes.json()) as { item?: unknown };
            const cleanPushed = sanitizeUserInfographic(pushed.item) ?? localItem;
            byId.set(cleanPushed.id, cleanPushed);
            await upsertLocalUserInfographic(cleanPushed);
          } else {
            byId.set(localItem.id, localItem);
          }
        } catch {
          byId.set(localItem.id, localItem);
        }
      }
    }

    return Array.from(byId.values()).sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  } catch {
    return localItems;
  }
}

export async function upsertUserInfographic(
  item: InfographicItem
): Promise<boolean> {
  const localOk = await upsertLocalUserInfographic(item);
  if (typeof window === "undefined" || typeof fetch !== "function") {
    return localOk;
  }
  try {
    const res = await fetch("/api/uploads/infographics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    if (res.ok) {
      return true;
    }
    return localOk;
  } catch {
    return localOk;
  }
}

export async function deleteUserInfographic(id: string): Promise<boolean> {
  const localOk = await deleteLocalUserInfographic(id);
  if (typeof window === "undefined" || typeof fetch !== "function") {
    return localOk;
  }
  try {
    const res = await fetch(`/api/uploads/infographics/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    return res.ok || localOk;
  } catch {
    return localOk;
  }
}

export function loadStarredBuiltinIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STARRED_BUILTIN_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

export function saveStarredBuiltinIds(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STARRED_BUILTIN_KEY, JSON.stringify(ids));
  } catch {
    // Ignore
  }
}

export function exportInfographicsBackupJson(items: InfographicItem[]): string {
  return JSON.stringify(
    {
      app: "EconPrep Economics Infographics",
      exportedAt: new Date().toISOString(),
      count: items.length,
      items,
    },
    null,
    2
  );
}

export function parseInfographicsBackupJson(rawText: string): InfographicItem[] | null {
  try {
    const parsed: unknown = JSON.parse(rawText);
    const list = isRecord(parsed) && Array.isArray(parsed.items)
      ? parsed.items
      : Array.isArray(parsed)
        ? parsed
        : null;
    if (!list) return null;
    return list
      .map((entry) => sanitizeUserInfographic(entry))
      .filter((entry): entry is InfographicItem => entry !== null);
  } catch {
    return null;
  }
}

export async function readImageFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read image file"));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read image file"));
    reader.readAsDataURL(file);
  });
}
