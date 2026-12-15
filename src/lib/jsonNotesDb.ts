import { markdownSchema, markdownSections } from "./markdownNotes";
import type {
  JsonImportDefaults,
  JsonImportParseResult,
  JsonNoteBlock,
  JsonNoteExamScope,
  JsonNoteRecord,
  JsonNoteSection,
  JsonNoteUnitId,
} from "@/types/jsonNote";
import type { SimulatorId } from "@/types/syllabus";

const STATIC_HOST = process.env.NEXT_PUBLIC_STATIC_HOST === "1";
const DB_NAME = "arthaprep_json_notes_db_v1";
const DB_VERSION = 1;
const STORE_NOTES = "json_notes";
const FALLBACK_KEY = "arthaprep_json_notes_fallback_v1";

const VALID_UNITS = new Set<JsonNoteUnitId>([
  "microeconomics",
  "macroeconomics",
  "statistics-econometrics",
  "mathematical-methods",
  "indian-economy",
  "public-economics",
  "international-economics",
  "general",
]);

const VALID_SIMULATORS = new Set<SimulatorId>([
  "is-lm",
  "slutsky",
  "monopoly-dwl",
  "oligopoly",
  "solow-growth",
  "tax-incidence",
  "tariff-trade",
  "hypothesis-power",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}

function slugifyId(input: string, fallback = "item"): string {
  const cleaned = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return cleaned || fallback;
}

function createId(prefix = "jnote"): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 10)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function sanitizeJsonUnitId(value: unknown): JsonNoteUnitId {
  if (typeof value === "string") {
    const lower = value.trim().toLowerCase();
    if (VALID_UNITS.has(lower as JsonNoteUnitId)) return lower as JsonNoteUnitId;
    if (lower.includes("micro")) return "microeconomics";
    if (lower.includes("macro") || lower.includes("money") || lower.includes("banking")) {
      return "macroeconomics";
    }
    if (lower.includes("stat") || lower.includes("econometric")) {
      return "statistics-econometrics";
    }
    if (lower.includes("math") || lower.includes("calculus") || lower.includes("matrix")) {
      return "mathematical-methods";
    }
    if (lower.includes("india")) return "indian-economy";
    if (lower.includes("public") || lower.includes("fiscal")) return "public-economics";
    if (lower.includes("inter") || lower.includes("trade") || lower.includes("bop")) {
      return "international-economics";
    }
  }
  return "general";
}

export function sanitizeJsonExamScope(value: unknown): JsonNoteExamScope {
  if (
    value === "all" ||
    value === "cuet-pg" ||
    value === "ugc-net" ||
    value === "cuet-ug" ||
    value === "both"
  ) {
    return value;
  }
  if (typeof value === "string") {
    const low = value.toLowerCase();
    if (low.includes("pg") && low.includes("net")) return "both";
    if (low.includes("pg") || low.includes("coqp10")) return "cuet-pg";
    if (low.includes("net")) return "ugc-net";
    if (low.includes("ug")) return "cuet-ug";
  }
  return "all";
}

function sanitizeTags(raw: unknown, extra: string[] = []): string[] {
  const fromRaw = Array.isArray(raw)
    ? raw.map((t) => asString(t).trim()).filter(Boolean)
    : typeof raw === "string"
      ? raw.split(",").map((t) => t.trim()).filter(Boolean)
      : [];
  const combined = Array.from(new Set([...fromRaw, ...extra.map((t) => t.trim()).filter(Boolean)]));
  return combined.slice(0, 18);
}

function sanitizeBlock(raw: unknown): JsonNoteBlock | null {
  if (typeof raw === "string" && raw.trim()) {
    return { type: "markdown", content: raw.trim() };
  }
  if (!isRecord(raw)) return null;

  const t = asString(raw.type).toLowerCase();

  if (t === "paragraph" && asString(raw.content).trim()) {
    return { type: "paragraph", content: asString(raw.content) };
  }
  if ((t === "markdown" || t === "text" || t === "note") && asString(raw.content || raw.text || raw.markdown).trim()) {
    return { type: "markdown", content: asString(raw.content || raw.text || raw.markdown) };
  }
  if (t === "heading" && asString(raw.content || raw.text || raw.title).trim()) {
    return {
      type: "heading",
      level: raw.level === 4 ? 4 : 3,
      content: asString(raw.content || raw.text || raw.title),
    };
  }
  if (t === "definition" && asString(raw.term || raw.title).trim() && asString(raw.content || raw.definition).trim()) {
    return {
      type: "definition",
      term: asString(raw.term || raw.title),
      content: asString(raw.content || raw.definition),
    };
  }
  if (t === "intuition" && asString(raw.content).trim()) {
    return {
      type: "intuition",
      title: asString(raw.title).trim() || undefined,
      content: asString(raw.content),
    };
  }
  if (t === "formula" && asString(raw.latex || raw.formula || raw.content).trim()) {
    const variables = Array.isArray(raw.variables)
      ? raw.variables
          .filter(isRecord)
          .map((v) => ({
            symbol: asString(v.symbol).trim(),
            meaning: asString(v.meaning).trim(),
          }))
          .filter((v) => v.symbol && v.meaning)
      : undefined;
    return {
      type: "formula",
      title: asString(raw.title).trim() || undefined,
      latex: asString(raw.latex || raw.formula || raw.content),
      explanation: asString(raw.explanation).trim() || undefined,
      variables: variables && variables.length > 0 ? variables : undefined,
    };
  }
  if (t === "list" && Array.isArray(raw.items)) {
    const items = raw.items.map((x) => asString(x).trim()).filter(Boolean);
    if (items.length === 0) return null;
    return {
      type: "list",
      ordered: Boolean(raw.ordered),
      title: asString(raw.title).trim() || undefined,
      items,
    };
  }
  if (t === "table" && Array.isArray(raw.headers) && Array.isArray(raw.rows)) {
    const headers = raw.headers.map((h) => asString(h));
    const rows = raw.rows
      .filter(Array.isArray)
      .map((r) => r.map((cell) => asString(cell)));
    if (headers.length === 0 && rows.length === 0) return null;
    return {
      type: "table",
      caption: asString(raw.caption).trim() || undefined,
      headers,
      rows,
    };
  }
  if (t === "exam-trap" && asString(raw.content).trim()) {
    return {
      type: "exam-trap",
      title: asString(raw.title).trim() || "Exam Trap",
      content: asString(raw.content),
      pyqHint: asString(raw.pyqHint).trim() || undefined,
    };
  }
  if (t === "qa" && asString(raw.question || raw.prompt).trim()) {
    return {
      type: "qa",
      question: asString(raw.question || raw.prompt),
      answer: asString(raw.answer || raw.explanation || raw.solution),
      hint: asString(raw.hint).trim() || undefined,
    };
  }
  if (t === "key-value" && Array.isArray(raw.pairs)) {
    const pairs = raw.pairs
      .filter(isRecord)
      .map((p) => ({ key: asString(p.key).trim(), value: asString(p.value).trim() }))
      .filter((p) => p.key);
    if (pairs.length === 0) return null;
    return {
      type: "key-value",
      title: asString(raw.title).trim() || undefined,
      pairs,
    };
  }
  if (
    t === "simulator" &&
    typeof raw.simulatorId === "string" &&
    VALID_SIMULATORS.has(raw.simulatorId as SimulatorId)
  ) {
    return {
      type: "simulator",
      simulatorId: raw.simulatorId as SimulatorId,
      title: asString(raw.title).trim() || "Interactive Simulator",
      caption: asString(raw.caption),
    };
  }

  // Fallback heuristics for untyped block objects
  if (asString(raw.question || raw.prompt).trim() && asString(raw.answer || raw.explanation || raw.back).trim()) {
    return {
      type: "qa",
      question: asString(raw.question || raw.prompt),
      answer: asString(raw.answer || raw.explanation || raw.back),
      hint: asString(raw.hint).trim() || undefined,
    };
  }
  if (asString(raw.front).trim() && asString(raw.back).trim()) {
    return {
      type: "qa",
      question: asString(raw.front),
      answer: asString(raw.back),
    };
  }
  if (asString(raw.term).trim() && asString(raw.definition || raw.meaning || raw.content).trim()) {
    return {
      type: "definition",
      term: asString(raw.term),
      content: asString(raw.definition || raw.meaning || raw.content),
    };
  }
  if (asString(raw.latex || raw.formula).trim()) {
    return {
      type: "formula",
      title: asString(raw.title || raw.name).trim() || undefined,
      latex: asString(raw.latex || raw.formula),
      explanation: asString(raw.explanation || raw.meaning || raw.description).trim() || undefined,
    };
  }

  return null;
}

function sanitizeSection(raw: unknown, idx: number): JsonNoteSection | null {
  if (!isRecord(raw)) return null;
  const title = asString(raw.title || raw.heading || raw.name || raw.topic).trim() || `Section ${idx + 1}`;
  const blocksRaw = Array.isArray(raw.blocks)
    ? raw.blocks
    : Array.isArray(raw.items)
      ? raw.items
      : [];

  const blocks = blocksRaw
    .map(sanitizeBlock)
    .filter((b): b is JsonNoteBlock => b !== null);

  if (blocks.length === 0) {
    const directText = asString(raw.content || raw.markdown || raw.body || raw.text || raw.summary).trim();
    if (directText) {
      blocks.push({ type: "markdown", content: directText });
    }
  }
  if (blocks.length === 0) return null;

  return {
    id: asString(raw.id).trim() || `${slugifyId(title, "sec")}-${idx + 1}`,
    title,
    blocks,
  };
}

function genericValueToBlocks(value: unknown, title?: string): JsonNoteBlock[] {
  const blocks: JsonNoteBlock[] = [];

  if (typeof value === "string") {
    if (value.trim()) blocks.push({ type: "markdown", content: value.trim() });
    return blocks;
  }
  if (typeof value === "number" || typeof value === "boolean") {
    blocks.push({ type: "paragraph", content: String(value) });
    return blocks;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return blocks;
    const allPrimitives = value.every(
      (item) => typeof item === "string" || typeof item === "number" || typeof item === "boolean"
    );
    if (allPrimitives) {
      blocks.push({
        type: "list",
        title,
        items: value.map((v) => String(v)),
      });
      return blocks;
    }

    const parsedStructured = value
      .map(sanitizeBlock)
      .filter((b): b is JsonNoteBlock => b !== null);
    if (parsedStructured.length === value.length) {
      return parsedStructured;
    }

    for (let i = 0; i < value.length; i++) {
      const entry = value[i];
      if (isRecord(entry)) {
        const entryTitle = asString(
          entry.title || entry.name || entry.topic || entry.heading || entry.term
        ).trim();
        if (entryTitle) {
          blocks.push({ type: "heading", level: 4, content: entryTitle });
        }
        const subBlocks = genericRecordToBlocks(entry, new Set(["title", "name", "topic", "heading"]));
        blocks.push(...subBlocks);
      } else {
        blocks.push(...genericValueToBlocks(entry));
      }
    }
    return blocks;
  }
  if (isRecord(value)) {
    return genericRecordToBlocks(value);
  }
  return blocks;
}

function genericRecordToBlocks(
  obj: Record<string, unknown>,
  skipKeys: Set<string> = new Set()
): JsonNoteBlock[] {
  const blocks: JsonNoteBlock[] = [];
  const kvPairs: Array<{ key: string; value: string }> = [];

  const flushKv = () => {
    if (kvPairs.length > 0) {
      blocks.push({ type: "key-value", pairs: [...kvPairs] });
      kvPairs.length = 0;
    }
  };

  for (const [k, v] of Object.entries(obj)) {
    if (skipKeys.has(k) || v === null || v === undefined) continue;
    if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
      const str = String(v).trim();
      if (!str) continue;
      if (str.length > 140 || str.includes("\n")) {
        flushKv();
        blocks.push({ type: "heading", level: 4, content: k });
        blocks.push({ type: "markdown", content: str });
      } else {
        kvPairs.push({ key: k, value: str });
      }
    } else {
      flushKv();
      blocks.push({ type: "heading", level: 4, content: k });
      blocks.push(...genericValueToBlocks(v));
    }
  }
  flushKv();
  return blocks;
}

function buildRecordFromObject(
  obj: Record<string, unknown>,
  defaults: JsonImportDefaults,
  fallbackTitle: string,
  schemaLabel: string
): JsonNoteRecord {
  const now = new Date().toISOString();
  const baseTitle =
    asString(obj.title || obj.name || obj.topicTitle || obj.subject || obj.topic).trim() ||
    fallbackTitle;

  const sections: JsonNoteSection[] = [];

  if (obj.detectedSchema === markdownSchema && typeof obj.markdown === "string") {
    sections.push(...markdownSections(obj.markdown, defaults.fileName ?? fallbackTitle).sections);
  }

  // 1. Existing TopicSection[] array
  if (!sections.length && Array.isArray(obj.sections)) {
    obj.sections.forEach((sec, idx) => {
      const clean = sanitizeSection(sec, idx);
      if (clean) sections.push(clean);
    });
  }

  // 2. Direct blocks array
  if (sections.length === 0 && Array.isArray(obj.blocks)) {
    const cleanBlocks = obj.blocks
      .map(sanitizeBlock)
      .filter((b): b is JsonNoteBlock => b !== null);
    if (cleanBlocks.length > 0) {
      sections.push({
        id: `${slugifyId(baseTitle)}-main`,
        title: "Overview",
        blocks: cleanBlocks,
      });
    }
  }

  // 3. Markdown / content / notes fields + auxiliary Q&A / formulas / definitions arrays
  if (sections.length === 0) {
    const bodyText = asString(
      obj.content || obj.markdown || obj.body || obj.text || obj.description || obj.summary
    ).trim();
    if (bodyText) {
      sections.push({
        id: `${slugifyId(baseTitle)}-notes`,
        title: "Study Notes",
        blocks: [{ type: "markdown", content: bodyText }],
      });
    }

    const arraySources: Array<{ keys: string[]; title: string }> = [
      { keys: ["definitions", "terms", "glossary"], title: "Key Definitions" },
      { keys: ["formulas", "equations", "identities"], title: "Formulas & Identities" },
      { keys: ["points", "keyPoints", "bullets", "highlights", "takeaways", "items"], title: "Key Points" },
      { keys: ["questions", "qa", "flashcards", "quiz"], title: "Practice Q&A / Flashcards" },
      { keys: ["traps", "examTraps", "warnings"], title: "Exam Traps" },
    ];

    for (const src of arraySources) {
      for (const k of src.keys) {
        if (Array.isArray(obj[k]) && (obj[k] as unknown[]).length > 0) {
          const blocks = genericValueToBlocks(obj[k]);
          if (blocks.length > 0) {
            sections.push({
              id: `${slugifyId(src.title)}-${sections.length + 1}`,
              title: src.title,
              blocks,
            });
          }
          break;
        }
      }
    }

    if (Array.isArray(obj.subtopics)) {
      (obj.subtopics as unknown[]).forEach((sub, idx) => {
        const sec = sanitizeSection(sub, idx);
        if (sec) sections.push(sec);
      });
    }
  }

  // 4. Generic fallback transforming top-level keys into sections
  if (sections.length === 0) {
    const metaSkip = new Set([
      "id",
      "title",
      "name",
      "unitId",
      "unit",
      "examScope",
      "exam",
      "folder",
      "category",
      "tags",
      "starred",
      "pinned",
      "createdAt",
      "updatedAt",
      "lastOpenedAt",
      "detectedSchema",
      "rawJson",
      "personalNotes",
    ]);
    for (const [k, v] of Object.entries(obj)) {
      if (metaSkip.has(k) || v === null || v === undefined) continue;
      const blocks = genericValueToBlocks(v);
      if (blocks.length > 0) {
        sections.push({
          id: `${slugifyId(k)}-${sections.length + 1}`,
          title: k.replace(/[_-]+/g, " ").replace(/\b\w/g, (m) => m.toUpperCase()),
          blocks,
        });
      }
    }
  }

  if (sections.length === 0) {
    sections.push({
      id: "raw-overview",
      title: "JSON Content",
      blocks: [
        {
          type: "markdown",
          content: "```json\n" + JSON.stringify(obj, null, 2) + "\n```",
        },
      ],
    });
  }

  return {
    id:
      asString(obj.id).trim() && !asString(obj.id).includes(" ")
        ? asString(obj.id).trim()
        : createId(),
    title: baseTitle,
    summary: asString(obj.summary || obj.subtitle).trim() || undefined,
    sourceFileName: asString(obj.sourceFileName).trim() || defaults.fileName,
    detectedSchema: asString(obj.detectedSchema).trim() || schemaLabel,
    unitId: sanitizeJsonUnitId(obj.unitId ?? obj.unit ?? defaults.unitId),
    examScope: sanitizeJsonExamScope(obj.examScope ?? obj.exam ?? defaults.examScope),
    folder:
      asString(obj.folder || obj.category).trim() || defaults.folder || "Imported JSON",
    tags: sanitizeTags(obj.tags, defaults.tags),
    starred: Boolean(obj.starred),
    pinned: Boolean(obj.pinned),
    sections,
    rawJson:
      typeof obj.rawJson === "string" && obj.rawJson.trim()
        ? obj.rawJson
        : JSON.stringify(obj, null, 2),
    personalNotes: asString(obj.personalNotes),
    createdAt: asString(obj.createdAt).trim() || now,
    updatedAt: asString(obj.updatedAt).trim() || now,
    lastOpenedAt: asString(obj.lastOpenedAt).trim() || now,
  };
}

/**
 * Parses almost any JSON study notes payload into validated JsonNoteRecord items:
 * - EconPrep backup/bundle ({ items: [...] } or { notes: [...] })
 * - EconPrep TopicSection[] array or Record<topicId, TopicSection[]>
 * - Single note object, array of note objects, Q&A / flashcard arrays, or arbitrary JSON
 */
export function parseImportedJsonNotes(
  rawText: string,
  defaults: JsonImportDefaults = {}
): JsonImportParseResult {
  const parsed: unknown = JSON.parse(rawText);
  const warnings: string[] = [];
  const baseFileName = defaults.fileName
    ? defaults.fileName
        .replace(/\.json$/i, "")
        .replace(/[_-]+/g, " ")
        .trim()
    : "Imported JSON Note";

  // Case 1: Array at root
  if (Array.isArray(parsed)) {
    if (parsed.length === 0) {
      throw new Error("JSON array is empty — nothing to import.");
    }

    // Check if array looks like TopicSection[] belonging to ONE document
    const looksLikeTopicSectionArray = parsed.every(
      (el) => isRecord(el) && Array.isArray(el.blocks)
    );
    if (looksLikeTopicSectionArray) {
      const sections = parsed
        .map((s, idx) => sanitizeSection(s, idx))
        .filter((s): s is JsonNoteSection => s !== null);
      return {
        detectedSchema: "EconPrep TopicSection[]",
        warnings,
        notes: [
          buildRecordFromObject(
            {
              title: baseFileName,
              sections,
              rawJson: JSON.stringify(parsed, null, 2),
            },
            defaults,
            baseFileName,
            "EconPrep TopicSection[]"
          ),
        ],
      };
    }

    // Check if array is a list of note objects (has title/topic/content/sections)
    const looksLikeNoteList = parsed.every(
      (el) =>
        isRecord(el) &&
        (typeof el.title === "string" ||
          typeof el.name === "string" ||
          Array.isArray(el.sections) ||
          typeof el.content === "string" ||
          typeof el.markdown === "string")
    );
    if (looksLikeNoteList) {
      const notes = parsed.map((el, idx) =>
        buildRecordFromObject(
          el as Record<string, unknown>,
          defaults,
          `${baseFileName} #${idx + 1}`,
          "JSON Note Array"
        )
      );
      return {
        detectedSchema: `JSON Note Array (${notes.length} notes)`,
        warnings,
        notes,
      };
    }

    // Otherwise array of Q&As / flashcards / formulas / generic objects -> single structured note
    const blocks = genericValueToBlocks(parsed);
    const now = new Date().toISOString();
    return {
      detectedSchema: "JSON Items Collection",
      warnings,
      notes: [
        {
          id: createId(),
          title: baseFileName,
          sourceFileName: defaults.fileName,
          detectedSchema: "JSON Items Collection",
          unitId: sanitizeJsonUnitId(defaults.unitId),
          examScope: sanitizeJsonExamScope(defaults.examScope),
          folder: defaults.folder || "Imported JSON",
          tags: sanitizeTags(defaults.tags),
          starred: false,
          pinned: false,
          sections: [
            {
              id: "imported-items",
              title: `Imported Items (${parsed.length})`,
              blocks,
            },
          ],
          rawJson: JSON.stringify(parsed, null, 2),
          personalNotes: "",
          createdAt: now,
          updatedAt: now,
          lastOpenedAt: now,
        },
      ],
    };
  }

  // Case 2: Root object
  if (isRecord(parsed)) {
    // 2a: EconPrep / bundle envelope ({ items: [...] } or { notes: [...] })
    const listCandidate = Array.isArray(parsed.items)
      ? parsed.items
      : Array.isArray(parsed.notes)
        ? parsed.notes
        : null;

    if (listCandidate && listCandidate.length > 0 && listCandidate.every(isRecord)) {
      const bundleFolder = asString(parsed.folder).trim() || defaults.folder;
      const notes = listCandidate.map((entry, idx) =>
        buildRecordFromObject(
          entry as Record<string, unknown>,
          { ...defaults, folder: bundleFolder },
          `${baseFileName} #${idx + 1}`,
          "JSON Notes Bundle"
        )
      );
      return {
        detectedSchema: `JSON Notes Bundle (${notes.length} notes)`,
        warnings,
        notes,
      };
    }

    // 2b: Topic map Record<string, TopicSection[]> (like src/data/studyNotes/*.ts)
    const values = Object.values(parsed);
    const looksLikeTopicMap =
      values.length > 0 &&
      values.every(
        (v) =>
          Array.isArray(v) &&
          v.length > 0 &&
          v.every((sec) => isRecord(sec) && Array.isArray(sec.blocks))
      );

    if (looksLikeTopicMap) {
      const notes: JsonNoteRecord[] = Object.entries(parsed).map(([topicSlug, rawSecs]) => {
        const prettyTitle = topicSlug
          .replace(/[_-]+/g, " ")
          .replace(/\b\w/g, (m) => m.toUpperCase());
        return buildRecordFromObject(
          {
            id: createId(slugifyId(topicSlug, "topic")),
            title: prettyTitle,
            sections: rawSecs,
            tags: [topicSlug],
            rawJson: JSON.stringify({ [topicSlug]: rawSecs }, null, 2),
          },
          defaults,
          prettyTitle,
          "EconPrep Topic Map"
        );
      });
      return {
        detectedSchema: `Topic Map JSON (${notes.length} topics)`,
        warnings,
        notes,
      };
    }

    // 2c: Single note object (structured or generic)
    return {
      detectedSchema: Array.isArray(parsed.sections)
        ? "Structured Note JSON"
        : "Single JSON Note",
      warnings,
      notes: [
        buildRecordFromObject(
          parsed,
          defaults,
          baseFileName,
          Array.isArray(parsed.sections) ? "Structured Note JSON" : "Single JSON Note"
        ),
      ],
    };
  }

  throw new Error("Root JSON value must be an object or array.");
}

export function sanitizeJsonNoteRecord(raw: unknown): JsonNoteRecord | null {
  if (!isRecord(raw) || typeof raw.id !== "string" || typeof raw.title !== "string") {
    return null;
  }
  const title = raw.title.trim();
  if (!title) return null;
  const now = new Date().toISOString();
  const sections = Array.isArray(raw.sections)
    ? raw.sections
        .map((s, idx) => sanitizeSection(s, idx))
        .filter((s): s is JsonNoteSection => s !== null)
    : [];

  return {
    id: raw.id,
    title,
    summary: asString(raw.summary).trim() || undefined,
    sourceFileName: asString(raw.sourceFileName).trim() || undefined,
    detectedSchema: asString(raw.detectedSchema).trim() || "Imported JSON",
    unitId: sanitizeJsonUnitId(raw.unitId),
    examScope: sanitizeJsonExamScope(raw.examScope),
    folder: asString(raw.folder).trim() || "Imported JSON",
    tags: sanitizeTags(raw.tags),
    starred: Boolean(raw.starred),
    pinned: Boolean(raw.pinned),
    sections:
      sections.length > 0
        ? sections
        : [
            {
              id: "empty-sec",
              title: "Notes",
              blocks: [{ type: "markdown", content: asString(raw.rawJson || "{}") }],
            },
          ],
    rawJson: typeof raw.rawJson === "string" ? raw.rawJson : JSON.stringify(raw, null, 2),
    personalNotes: asString(raw.personalNotes),
    createdAt: asString(raw.createdAt).trim() || now,
    updatedAt: asString(raw.updatedAt).trim() || now,
    lastOpenedAt: asString(raw.lastOpenedAt).trim() || now,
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
        if (!db.objectStoreNames.contains(STORE_NOTES)) {
          db.createObjectStore(STORE_NOTES, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function loadFallback(): JsonNoteRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FALLBACK_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(sanitizeJsonNoteRecord)
      .filter((x): x is JsonNoteRecord => x !== null);
  } catch {
    return [];
  }
}

function saveFallback(items: JsonNoteRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(FALLBACK_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage overflow
  }
}

async function loadLocalJsonNotes(): Promise<JsonNoteRecord[]> {
  const db = await openDatabase();
  if (!db) return loadFallback();
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NOTES, "readonly");
      const req = tx.objectStore(STORE_NOTES).getAll();
      req.onsuccess = () => {
        const rawList = Array.isArray(req.result) ? req.result : [];
        const clean = rawList
          .map(sanitizeJsonNoteRecord)
          .filter((n): n is JsonNoteRecord => n !== null)
          .sort((a, b) => {
            if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
            return new Date(b.lastOpenedAt).getTime() - new Date(a.lastOpenedAt).getTime();
          });
        db.close();
        resolve(clean);
      };
      req.onerror = () => {
        db.close();
        resolve(loadFallback());
      };
    } catch {
      db.close();
      resolve(loadFallback());
    }
  });
}

async function upsertLocalManyJsonNotes(notes: JsonNoteRecord[]): Promise<boolean> {
  if (notes.length === 0) return true;
  const db = await openDatabase();
  if (!db) {
    const existing = loadFallback().filter((x) => !notes.some((n) => n.id === x.id));
    saveFallback([...notes, ...existing]);
    return true;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NOTES, "readwrite");
      const store = tx.objectStore(STORE_NOTES);
      for (const n of notes) {
        store.put(n);
      }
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

async function deleteLocalJsonNote(id: string): Promise<boolean> {
  const db = await openDatabase();
  if (!db) {
    saveFallback(loadFallback().filter((x) => x.id !== id));
    return true;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NOTES, "readwrite");
      tx.objectStore(STORE_NOTES).delete(id);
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

export async function loadAllJsonNotes(): Promise<JsonNoteRecord[]> {
  const localNotes = await loadLocalJsonNotes();
  if (STATIC_HOST || typeof window === "undefined" || typeof fetch !== "function") {
    return localNotes;
  }

  try {
    const res = await fetch("/api/uploads/json-notes", { cache: "no-store" });
    if (!res.ok) return localNotes;
    const data = (await res.json()) as { items?: unknown[] };
    const serverNotes = Array.isArray(data.items)
      ? data.items
          .map(sanitizeJsonNoteRecord)
          .filter((n): n is JsonNoteRecord => n !== null)
      : [];

    const byId = new Map<string, JsonNoteRecord>(serverNotes.map((n) => [n.id, n]));
    const missingOnServer = localNotes.filter((n) => !byId.has(n.id));
    if (missingOnServer.length > 0) {
      try {
        await fetch("/api/uploads/json-notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ notes: missingOnServer }),
        });
      } catch {
        // Keep local copy in merged list below
      }
      for (const localNote of missingOnServer) {
        byId.set(localNote.id, localNote);
      }
    }

    return Array.from(byId.values()).sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return new Date(b.lastOpenedAt).getTime() - new Date(a.lastOpenedAt).getTime();
    });
  } catch {
    return localNotes;
  }
}

export async function upsertManyJsonNotes(notes: JsonNoteRecord[]): Promise<boolean> {
  if (notes.length === 0) return true;
  const localOk = await upsertLocalManyJsonNotes(notes);
  if (STATIC_HOST || typeof window === "undefined" || typeof fetch !== "function") {
    return localOk;
  }
  try {
    const res = await fetch("/api/uploads/json-notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes }),
    });
    return res.ok || localOk;
  } catch {
    return localOk;
  }
}

export async function upsertJsonNote(note: JsonNoteRecord): Promise<boolean> {
  return upsertManyJsonNotes([note]);
}

export async function deleteJsonNote(id: string): Promise<boolean> {
  const localOk = await deleteLocalJsonNote(id);
  if (STATIC_HOST || typeof window === "undefined" || typeof fetch !== "function") {
    return localOk;
  }
  try {
    const res = await fetch(`/api/uploads/json-notes/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    return res.ok || localOk;
  } catch {
    return localOk;
  }
}

export function exportJsonNoteAsMarkdown(note: JsonNoteRecord): string {
  if (note.detectedSchema === markdownSchema) {
    try { const source = JSON.parse(note.rawJson).markdown; if (typeof source === "string") return source; } catch { /* Export from structured sections below. */ }
  }
  const lines: string[] = [
    `# ${note.title}`,
    "",
    `- **Unit:** ${note.unitId} | **Exam:** ${note.examScope} | **Folder:** ${note.folder}`,
    note.tags.length > 0 ? `- **Tags:** ${note.tags.join(", ")}` : "- **Tags:** None",
    "",
  ];
  if (note.summary) {
    lines.push(note.summary, "");
  }
  for (const sec of note.sections) {
    lines.push(`## ${sec.title}`, "");
    for (const b of sec.blocks) {
      if (b.type === "paragraph" || b.type === "markdown") {
        lines.push(b.content, "");
      } else if (b.type === "heading") {
        lines.push(`${b.level === 4 ? "####" : "###"} ${b.content}`, "");
      } else if (b.type === "definition") {
        lines.push(`> **Definition (${b.term}):** ${b.content}`, "");
      } else if (b.type === "intuition") {
        lines.push(`> **Intuition${b.title ? ` — ${b.title}` : ""}:** ${b.content}`, "");
      } else if (b.type === "formula") {
        if (b.title) lines.push(`**${b.title}**`);
        lines.push(`$$${b.latex}$$`);
        if (b.explanation) lines.push(b.explanation);
        lines.push("");
      } else if (b.type === "list") {
        if (b.title) lines.push(`**${b.title}**`);
        b.items.forEach((item, idx) => {
          lines.push(b.ordered ? `${idx + 1}. ${item}` : `- ${item}`);
        });
        lines.push("");
      } else if (b.type === "table") {
        lines.push(`| ${b.headers.join(" | ")} |`);
        lines.push(`| ${b.headers.map(() => "---").join(" | ")} |`);
        for (const r of b.rows) {
          lines.push(`| ${r.join(" | ")} |`);
        }
        lines.push("");
      } else if (b.type === "exam-trap") {
        lines.push(`> **Exam Trap (${b.title}):** ${b.content}`, "");
      } else if (b.type === "qa") {
        lines.push(`**Q:** ${b.question}`, `**A:** ${b.answer}`, "");
      } else if (b.type === "key-value") {
        for (const p of b.pairs) {
          lines.push(`- **${p.key}:** ${p.value}`);
        }
        lines.push("");
      }
    }
  }
  if (note.personalNotes.trim()) {
    lines.push("## Personal Revision Notes", "", note.personalNotes, "");
  }
  return lines.join("\n");
}

export function exportJsonNotesBundle(notes: JsonNoteRecord[]): string {
  return JSON.stringify(
    {
      app: "EconPrep JSON Notes",
      exportedAt: new Date().toISOString(),
      count: notes.length,
      items: notes,
    },
    null,
    2
  );
}

export const SAMPLE_JSON_TEMPLATES = {
  richStructured: JSON.stringify(
    {
      title: "IS-LM & Mundell-Fleming Rapid Revision Pack",
      unitId: "macroeconomics",
      examScope: "cuet-pg",
      folder: "COQP10 High-Yield",
      tags: ["is-lm", "mundell-fleming", "policy-mix"],
      summary: "Concise formula, slope intuition, and exam-trap guide for open & closed macroeconomics.",
      sections: [
        {
          id: "closed-islm",
          title: "Closed-Economy IS-LM Mechanics",
          blocks: [
            {
              type: "definition",
              term: "IS Curve",
              content:
                "Locus of $(Y, r)$ pairs where goods market clears ($Y = C(Y-T) + I(r) + G$). Flatter investment demand or higher multiplier flattens IS.",
            },
            {
              type: "formula",
              title: "Goods Market & Monetary Multipliers",
              latex:
                "\\text{IS Slope} = -\\frac{1 - c(1-t)}{b}, \\qquad k_G = \\frac{1}{1 - c(1-t) + \\frac{b k}{h}}",
              explanation:
                "Higher interest sensitivity of money demand ($h \\to \\infty$, Liquidity Trap) eliminates crowding out ($k_G$ reaches full Keynesian multiplier).",
            },
            {
              type: "exam-trap",
              title: "Vertical LM vs Horizontal LM",
              content:
                "When money demand is insensitive to interest rate ($h = 0$), LM is vertical (Classical range): fiscal expansion causes 100% crowding out with zero output gain.",
              pyqHint: "Tested repeatedly in CUET PG 2023–2026 policy-mix questions.",
            },
          ],
        },
        {
          id: "open-mf",
          title: "Mundell-Fleming Matrix (Perfect Capital Mobility)",
          blocks: [
            {
              type: "table",
              caption: "Policy Effectiveness under Small Open Economy ($r = r^*$)",
              headers: ["Policy", "Floating Exchange Rate", "Fixed Exchange Rate"],
              rows: [
                ["Expansionary Fiscal ($\\uparrow G$)", "Ineffective (appreciation crowds out NX)", "Highly Effective ($\\uparrow M$ defends peg)"],
                ["Expansionary Monetary ($\\uparrow M$)", "Highly Effective (depreciation boosts NX)", "Ineffective (reserves drain out)"],
              ],
            },
            {
              type: "qa",
              question: "Why does monetary expansion fail under fixed exchange rates with perfect capital mobility?",
              answer:
                "Lower domestic interest rate triggers capital outflow; to defend the peg, the central bank sells foreign reserves and buys domestic currency, shrinking money supply right back to equilibrium.",
            },
          ],
        },
      ],
    },
    null,
    2
  ),
  flashcards: JSON.stringify(
    {
      title: "High-Yield Microeconomics Flashcards (Q&A JSON)",
      unitId: "microeconomics",
      examScope: "both",
      folder: "Flashcard Decks",
      tags: ["slutsky", "lerner", "duality"],
      questions: [
        {
          question: "What is the relationship between the Lerner Index ($L$) and price elasticity ($|\\varepsilon_d|$)?",
          answer: "$L = \\frac{P - MC}{P} = \\frac{1}{|\\varepsilon_d|}$. Monopolists always operate where $|\\varepsilon_d| > 1$.",
          hint: "Recall MR = P(1 - 1/|e|) = MC.",
        },
        {
          question: "State Shephard's Lemma using the expenditure function $e(p, u)$.",
          answer: "$\\frac{\\partial e(p, u)}{\\partial p_i} = h_i(p, u)$ (Hicksian compensated demand).",
        },
        {
          question: "When is a consumer's Slutsky substitution effect strictly smaller in magnitude than total effect for a normal good?",
          answer: "Always for a normal good! Because both Substitution Effect and Income Effect move in the same direction (opposite to $\\Delta P$).",
        },
      ],
    },
    null,
    2
  ),
};
