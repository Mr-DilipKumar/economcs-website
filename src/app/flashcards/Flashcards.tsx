"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Download, Layers, RotateCcw, Search, Shuffle, Upload, X } from "lucide-react";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { RichMarkdown } from "@/components/math/RichMarkdown";
import { cardKey, DECK_SUBJECTS, FLASHCARD_STORAGE_KEY, MAX_IMPORT_BYTES, mergeFlashcards, parseFlashcardImport, restoreFlashcards, type DeckTopic, type ImportCard, type StudyCard } from "@/lib/flashcards";

function download(name: string, value: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }));
  const a = document.createElement("a"); a.href = url; a.download = name; a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Flashcards({ topics, seeds }: { topics: DeckTopic[]; seeds: StudyCard[] }) {
  const { state, hydrated, setFlashcardStatus } = useStudyStore();
  const [imported, setImported] = useState<StudyCard[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  const [subject, setSubject] = useState("all");
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [mode, setMode] = useState("study");
  const [index, setIndex] = useState(0);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const [importOpen, setImportOpen] = useState(false);
  const [format, setFormat] = useState<"json" | "csv">("json");
  const [paste, setPaste] = useState("");
  const [destination, setDestination] = useState("");
  const [importError, setImportError] = useState("");
  const [preview, setPreview] = useState<ImportCard[] | null>(null);
  const [reading, setReading] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const fileRead = useRef(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FLASHCARD_STORAGE_KEY);
      if (raw) setImported(restoreFlashcards(raw, topics));
      setReady(true);
    } catch { setStorageError("Saved decks could not be loaded. Imports are paused to protect them. Check browser storage permissions and reload."); }
  }, [topics]);

  useEffect(() => {
    if (importOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [importOpen]);

  const allCards = useMemo(() => [...seeds, ...imported], [seeds, imported]);
  const topicMap = useMemo(() => new Map(topics.map(t => [t.code, t])), [topics]);
  const counts = useMemo(() => {
    const result = new Map<string, number>();
    for (const c of allCards) result.set(c.topicCode, (result.get(c.topicCode) ?? 0) + 1);
    return result;
  }, [allCards]);
  const matchingTopics = topics.filter(t => subject === "all" || t.code.startsWith(`${subject}.`));
  const visible = useMemo(() => {
    const search = query.trim().toLowerCase();
    const rank = new Map(order.map((id, i) => [id, i]));
    return allCards.filter(c => (subject === "all" || c.topicCode.startsWith(`${subject}.`))
      && (topic === "all" || c.topicCode === topic)
      && (status === "all" || (status === "new" ? !state.flashcardStatus[c.id] : state.flashcardStatus[c.id] === status))
      && (!search || `${c.front} ${c.back} ${topicMap.get(c.topicCode)?.description} ${c.topicCode}`.toLowerCase().includes(search)))
      .sort((a, b) => (rank.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (rank.get(b.id) ?? Number.MAX_SAFE_INTEGER));
  }, [allCards, subject, topic, status, state.flashcardStatus, query, topicMap, order]);
  const position = Math.min(index, Math.max(0, visible.length - 1));
  const card = visible[position];
  const revealed = !!card && revealedId === card.id;
  const mastered = allCards.filter(c => state.flashcardStatus[c.id] === "mastered").length;
  const review = allCards.filter(c => state.flashcardStatus[c.id] === "review").length;
  const resetPosition = () => { setIndex(0); setRevealedId(null); };
  const navigate = (delta: number) => { setIndex(position + delta); setRevealedId(null); };
  const chooseTopic = (code: string) => {
    setSubject(code.split(".")[0]); setTopic(code); setStatus("all"); setQuery(""); setMode("study"); resetPosition();
    requestAnimationFrame(() => document.getElementById("fc-study-heading")?.focus());
  };
  const mark = (value: "mastered" | "review") => {
    if (!card) return;
    setFlashcardStatus(card.id, value);
    setNotice(value === "mastered" ? "Card marked as mastered." : "Card saved for another review.");
    setRevealedId(null);
    // A status-filtered card can disappear; keep its slot for the following card.
    if (status === "all" || status === value) setIndex(visible.length > 1 ? (position + 1) % visible.length : 0);
  };
  const shuffle = () => {
    const ids = allCards.map(c => c.id);
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    setOrder(ids); resetPosition(); setNotice("Cards shuffled.");
  };
  const openImport = () => {
    setDestination(topic === "all" ? "" : topic); setPreview(null); setImportError(""); setImportOpen(true);
  };
  const inspect = (text = paste, kind = format) => {
    setImportError(""); setPreview(null);
    try { setPreview(parseFlashcardImport(text, kind, topics, destination)); }
    catch (error) { setImportError(error instanceof Error ? error.message : "Could not read flashcards."); }
  };
  const commit = () => {
    if (!preview || !ready) return;
    const { added, skipped } = mergeFlashcards(allCards, preview, () => crypto.randomUUID());
    if (imported.length + added.length > 5000) { setImportError("This browser can store up to 5,000 imported cards. Export your decks before starting a new collection."); return; }
    try {
      const next = [...imported, ...added];
      localStorage.setItem(FLASHCARD_STORAGE_KEY, JSON.stringify({ version: 1, cards: next }));
      setImported(next); setImportOpen(false); setPaste(""); setPreview(null);
      setNotice(`Imported ${added.length} cards. Skipped ${skipped} duplicates. Saved in this browser.`);
      setSubject("all"); setTopic("all"); setQuery(""); setStatus("all"); resetPosition();
    } catch { setImportError("Browser storage is full or unavailable. Nothing was imported. Export a backup and free storage, then try again."); }
  };
  const existingKeys = useMemo(() => new Set(allCards.map(cardKey)), [allCards]);
  const duplicateCount = preview ? preview.length - new Set(preview.filter(c => !existingKeys.has(cardKey(c))).map(cardKey)).size : 0;

  return <div className="ap-personal fc-page">
    <header className="fc-header">
      <div><div className="fc-eyebrow"><Layers size={16}/> CUET PG ECONOMICS · COQP10</div>
        <h1>Flashcards</h1><p>One question at a time. Build recall across the whole syllabus.</p></div>
      <div className="fc-actions">
        <button className="ap-btn" onClick={() => { download("cuet-pg-flashcards.json", { version: 1, cards: allCards }); setNotice("Exported all starter and imported cards. This file contains card content only."); }} disabled={!ready}><Download/>Export cards</button>
        <button className="ap-btn primary" onClick={openImport} disabled={!ready}><Upload/>Import flashcards</button>
      </div>
    </header>
    <div className="fc-summary" aria-label="Flashcard collection summary">
      <div><strong>{allCards.length}</strong><span>Flashcards</span></div><div><strong>{topics.length}</strong><span>Topics in 7 subjects</span></div>
      <div><strong>{mastered}</strong><span>Mastered</span></div><div><strong>{review}</strong><span>To review</span></div>
    </div>
    <p className="fc-source">Aligned to your COQP10 Advanced Syllabus, 3rd edition. Two starter cards in every numbered topic, including the document’s PYQ additions. Practice cards are not official exam questions.</p>
    {storageError && <p role="alert" className="fc-error">{storageError}</p>}
    <div className="fc-notice" role="status">{notice}</div>
    <section aria-label="Choose a subject" className="fc-subjects">
      {[{ id: "all", title: "All subjects", shortTitle: "All subjects" }, ...DECK_SUBJECTS].map(s => {
        const n = s.id === "all" ? allCards.length : allCards.filter(c => c.topicCode.startsWith(`${s.id}.`)).length;
        return <button key={s.id} aria-pressed={subject === s.id} onClick={() => { setSubject(s.id); setTopic("all"); resetPosition(); }}>
          <span>{s.shortTitle}</span><small>{n} cards</small>
        </button>;
      })}
    </section>
    <nav className="mode-nav" aria-label="Flashcard view">
      <button aria-pressed={mode === "study"} onClick={() => setMode("study")}><Layers/>Study cards</button>
      <button aria-pressed={mode === "topics"} onClick={() => setMode("topics")}>Topic library <span>({matchingTopics.length})</span></button>
    </nav>
    {mode === "topics" ? <section className="fc-topic-grid" aria-label="Syllabus topic decks">
      {matchingTopics.map(t => <button key={t.code} className="fc-topic" onClick={() => chooseTopic(t.code)}>
        <span className="fc-eyebrow">{DECK_SUBJECTS.find(s => s.id === t.code.split(".")[0])?.shortTitle} · {t.code}</span>
        <strong>{t.title}</strong><span>{counts.get(t.code) ?? 0} cards <ChevronRight size={16}/></span>
      </button>)}
    </section> : <>
      <div className="fc-filters">
        <label>Topic<select value={topic} onChange={e => { setTopic(e.target.value); resetPosition(); }}><option value="all">All topics</option>
          {matchingTopics.map(t => <option key={t.code} value={t.code}>{t.code} · {t.title} ({counts.get(t.code)})</option>)}
        </select></label>
        <label>Progress<select value={status} onChange={e => { setStatus(e.target.value); resetPosition(); }}>
          <option value="all">All cards</option><option value="new">Not studied</option><option value="review">To review</option><option value="mastered">Mastered</option>
        </select></label>
        <label className="fc-search">Search cards<div><Search size={16}/><input type="search" placeholder="Concept, formula or topic…" value={query} onChange={e => { setQuery(e.target.value); resetPosition(); }}/></div></label>
      </div>
      <section className="fc-study" aria-labelledby="fc-study-heading">
        <div className="fc-study-top"><h2 id="fc-study-heading" tabIndex={-1}>{visible.length} matching cards</h2><button className="ap-btn" onClick={shuffle} disabled={!visible.length}><Shuffle/>Shuffle</button></div>
        {card ? <>
          <article className="fc-card" aria-label="Current flashcard">
            <div className="fc-card-meta"><span>{DECK_SUBJECTS.find(s => s.id === card.topicCode.split(".")[0])?.shortTitle} · {card.topicCode}</span>
              <span>{card.id.startsWith("import-") ? "Imported" : "Starter"} · {state.flashcardStatus[card.id] === "mastered" ? "Mastered" : state.flashcardStatus[card.id] === "review" ? "To review" : "Not studied"}</span></div>
            <h3>{topicMap.get(card.topicCode)?.title}</h3>
            <div className="fc-question"><span className="fc-label">QUESTION</span><RichMarkdown text={card.front}/></div>
            {revealed ? <div className="fc-answer" id="fc-answer"><span className="fc-label">ANSWER & EXPLANATION</span><RichMarkdown text={card.back}/></div>
              : <div className="fc-reveal"><p>Recall the answer before you reveal it.</p></div>}
            <button className="ap-btn primary fc-reveal-button" aria-expanded={revealed} onClick={() => setRevealedId(revealed ? null : card.id)}>{revealed ? "Hide answer" : "Reveal answer"}</button>
          </article>
          <div className="fc-study-bottom">
            <button className="ap-btn" onClick={() => navigate(-1)} disabled={position === 0}><ChevronLeft/>Previous</button>
            <span aria-live="polite">{position + 1} / {visible.length}</span>
            <button className="ap-btn" onClick={() => navigate(1)} disabled={position === visible.length - 1}>Next<ChevronRight/></button>
          </div>
          <div className="fc-grade"><button className="ap-btn" disabled={!revealed || !hydrated} onClick={() => mark("review")}><RotateCcw/>Review again</button>
            <button className="ap-btn primary" disabled={!revealed || !hydrated} onClick={() => mark("mastered")}><Check/>Got it</button></div>
          <p className="fc-footnote">Reveal the answer to rate your recall. Ratings save automatically on this device.</p>
        </> : <div className="ap-empty fc-empty"><Layers size={32}/><h3>No cards match these filters</h3><p>Try another topic or progress filter, or clear your search.</p><button className="ap-btn" onClick={() => { setQuery(""); setStatus("all"); setTopic("all"); resetPosition(); }}>Clear filters</button></div>}
      </section>
    </>}
    <p className="fc-footnote">Imported cards and review progress stay in this browser. Export cards to keep a portable copy of your card content.</p>

    <dialog ref={dialog} className="fc-dialog" aria-labelledby="fc-import-title" onCancel={() => { fileRead.current++; setReading(false); setImportOpen(false); }} onClick={e => { if (e.target === e.currentTarget) { fileRead.current++; setReading(false); setImportOpen(false); } }}>
      <div className="fc-import-head"><div><div className="fc-eyebrow">GROW YOUR COLLECTION</div><h2 id="fc-import-title">Import flashcards</h2></div><button className="ap-icon" aria-label="Close import" onClick={() => { fileRead.current++; setReading(false); setImportOpen(false); }}><X/></button></div>
      <p>Upload or paste JSON or CSV. Include a syllabus topic code on each card, or choose a destination below. Existing cards are kept; exact duplicates are skipped.</p>
      <label>Destination for cards without a topic<select value={destination} disabled={reading} onChange={e => { setDestination(e.target.value); setPreview(null); }}><option value="">Use each card’s topicCode</option>
        {DECK_SUBJECTS.map(s => <optgroup key={s.id} label={s.title}>{topics.filter(t => t.code.startsWith(`${s.id}.`)).map(t => <option key={t.code} value={t.code}>{t.code} · {t.title}</option>)}</optgroup>)}
      </select></label>
      <div className="fc-import-tools"><label className="fc-file">Choose a file (.json or .csv, up to 2 MB)<input type="file" accept=".json,.csv,application/json,text/csv" disabled={reading} onChange={async e => {
        const file = e.target.files?.[0]; e.target.value = ""; if (!file) return;
        const ticket = ++fileRead.current; setPreview(null); setImportError("");
        if (file.size > MAX_IMPORT_BYTES) { setImportError("Choose a file smaller than 2 MB."); return; }
        if (!/\.(json|csv)$/i.test(file.name)) { setImportError("Choose a .json or .csv file."); return; }
        const kind = file.name.toLowerCase().endsWith(".csv") ? "csv" : "json";
        setReading(true);
        try { const text = await file.text(); if (ticket !== fileRead.current) return; setPaste(text); setFormat(kind); inspect(text, kind); }
        catch { if (ticket === fileRead.current) setImportError("Could not read this file. Try choosing it again."); }
        finally { if (ticket === fileRead.current) setReading(false); }
      }}/></label>
        <button className="ap-btn" onClick={() => download("flashcard-template.json", { cards: [{ topicCode: destination || "1.1", front: "Your question", back: "Your answer and explanation" }] })}><Download/>JSON template</button>
      </div>
      <label>Paste format<select value={format} disabled={reading} onChange={e => { setFormat(e.target.value as "json" | "csv"); setPreview(null); }}><option value="json">JSON</option><option value="csv">CSV</option></select></label>
      <label>Flashcard content<textarea value={paste} disabled={reading} onChange={e => { setPaste(e.target.value); setPreview(null); }} placeholder={format === "json" ? '[{"topicCode":"1.1","front":"Question","back":"Answer"}]' : 'topicCode,front,back\n1.1,Question,Answer'}/></label>
      <p className="fc-footnote">Fields: topicCode, front, back. Question/answer aliases also work. Use Markdown and $LaTeX$ for formulas. CSV fields containing commas or line breaks must be quoted.</p>
      {importError && <p role="alert" className="fc-error">{importError}</p>}
      {preview && <div className="fc-preview" role="status"><strong>{preview.length} valid cards · {new Set(preview.map(c => c.topicCode)).size} topics</strong><p>{duplicateCount} duplicates will be skipped.</p><p>First card: {preview[0].front.slice(0, 180)}</p></div>}
      <div className="fc-actions"><button className="ap-btn" onClick={() => inspect()} disabled={!paste.trim() || reading}>{reading ? "Reading file…" : "Preview import"}</button><button className="ap-btn primary" onClick={commit} disabled={!preview || !ready || reading}>Import {preview ? preview.length - duplicateCount : ""} cards</button></div>
    </dialog>
  </div>;
}
