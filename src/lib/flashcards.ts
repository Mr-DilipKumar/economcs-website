export interface DeckTopic { code: string; title: string; description: string }
export interface DeckSubject { id: string; title: string; shortTitle: string }
export interface StudyCard { id: string; topicCode: string; front: string; back: string }
export type ImportCard = Omit<StudyCard, "id">;
export const FLASHCARD_STORAGE_KEY = "arthaprep_flashcards_v1";
export const MAX_IMPORT_BYTES = 2 * 1024 * 1024;

export const DECK_SUBJECTS: DeckSubject[] = [
  { id: "1", title: "Microeconomics", shortTitle: "Microeconomics" },
  { id: "2", title: "Macroeconomics", shortTitle: "Macroeconomics" },
  { id: "3", title: "Statistical Methods in Economics", shortTitle: "Statistics" },
  { id: "4", title: "Mathematical Methods in Economics", shortTitle: "Mathematics" },
  { id: "5", title: "Indian Economy", shortTitle: "Indian Economy" },
  { id: "6", title: "Public Economics", shortTitle: "Public Economics" },
  { id: "7", title: "International Economics", shortTitle: "International Economics" },
];

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// RFC-style quoted fields, including commas, escaped quotes and multiline answers.
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], field = "", quoted = false, closed = false;
  const finish = () => { row.push(field); field = ""; closed = false; };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else { quoted = false; closed = true; }
      } else field += c;
    } else if (c === ',') finish();
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      finish(); if (row.some(cell => cell.trim())) rows.push(row); row = [];
    } else if (c === '"' && !field && !closed) quoted = true;
    else {
      if (closed || c === '"') throw new Error("Invalid CSV quoting. Put fields containing quotes or commas inside double quotes.");
      field += c;
    }
  }
  if (quoted) throw new Error("CSV contains an unclosed quoted field.");
  finish(); if (row.some(cell => cell.trim())) rows.push(row);
  return rows;
}

function validateCards(rows: unknown[], topics: DeckTopic[], fallback: string): ImportCard[] {
  if (!rows.length) throw new Error("No cards found. Add at least one question and answer.");
  if (rows.length > 5000) throw new Error("Import up to 5,000 cards at a time.");
  return rows.map((row, index) => {
    const fail = (message: string): never => { throw new Error(`Card ${index + 1}: ${message}`); };
    if (!record(row)) return fail("expected an object with front, back and topicCode.");
    const front = row.front ?? row.question;
    const back = row.back ?? row.answer;
    if (typeof front !== "string" || !front.trim() || typeof back !== "string" || !back.trim()) return fail("front and back must be nonempty text.");
    if (front.length > 12000 || back.length > 12000) return fail("each side must be at most 12,000 characters.");
    const supplied = row.topicCode ?? row.topic;
    const code = typeof supplied === "string" && !supplied.trim() ? fallback : supplied ?? fallback;
    if (typeof code !== "string") return fail("topicCode must be text, e.g. \"1.1\".");
    const topic = topics.find(t => t.code === code.trim() || t.title.toLowerCase() === code.trim().toLowerCase());
    if (!topic) return fail(`unknown topic \"${code}\". Use a syllabus code or select a destination topic.`);
    return { topicCode: topic.code, front: front.trim(), back: back.trim() };
  });
}

export function parseFlashcardImport(text: string, format: "json" | "csv", topics: DeckTopic[], fallback = ""): ImportCard[] {
  if (new TextEncoder().encode(text).length > MAX_IMPORT_BYTES) throw new Error("Choose a file smaller than 2 MB.");
  const clean = text.replace(/^\uFEFF/, "").trim();
  let rows: unknown[];
  if (format === "csv") {
    const [header, ...data] = parseCsv(clean);
    if (!header) throw new Error("CSV is empty.");
    const names = header.map(h => h.trim().toLowerCase());
    if (new Set(names).size !== names.length) throw new Error("CSV headers must be unique.");
    if (!(names.includes("front") || names.includes("question")) || !(names.includes("back") || names.includes("answer"))) throw new Error("CSV needs front,back headers (or question,answer).");
    rows = data.map((cells, index) => {
      if (cells.length !== names.length) throw new Error(`CSV row ${index + 2}: expected ${names.length} columns, found ${cells.length}.`);
      return Object.fromEntries(names.map((name, i) => [name === "topiccode" ? "topicCode" : name, cells[i]]));
    });
  } else {
    let parsed: unknown;
    try { parsed = JSON.parse(clean); } catch { throw new Error("Invalid JSON. Check commas, quotes and brackets."); }
    const value = record(parsed) ? (parsed.cards ?? parsed.flashcards) : parsed;
    if (!Array.isArray(value)) throw new Error("Use a JSON array, or an object with a cards array.");
    rows = value;
  }
  return validateCards(rows, topics, fallback);
}

export function cardKey(card: ImportCard): string {
  return JSON.stringify([card.topicCode, card.front.trim(), card.back.trim()]);
}

export function mergeFlashcards(existing: StudyCard[], incoming: ImportCard[], createId: () => string) {
  const seen = new Set(existing.map(cardKey));
  const added: StudyCard[] = [];
  for (const card of incoming) {
    const key = cardKey(card);
    if (seen.has(key)) continue;
    seen.add(key);
    added.push({ ...card, id: `import-${createId()}` });
  }
  return { added, skipped: incoming.length - added.length };
}

export function restoreFlashcards(text: string, topics: DeckTopic[]): StudyCard[] {
  const value: unknown = JSON.parse(text);
  if (!record(value) || value.version !== 1 || !Array.isArray(value.cards)) throw new Error("Saved flashcards are not in a supported format.");
  if (!value.cards.length) return [];
  const rows = value.cards;
  const cards = validateCards(rows, topics, "");
  const seen = new Set<string>();
  return cards.map((card, i) => {
    const id = rows[i].id;
    if (typeof id !== "string" || !/^import-[a-zA-Z0-9-]{1,100}$/.test(id) || seen.has(id)) throw new Error("Saved flashcard identifiers are invalid.");
    seen.add(id);
    return { ...card, id };
  });
}
