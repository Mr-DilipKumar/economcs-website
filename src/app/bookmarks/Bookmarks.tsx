"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, BookmarkMinus, Search } from "lucide-react";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import dynamic from "next/dynamic";
import type { PYQQuestion } from "@/types/pyq";
import type { UGCNETQuestion } from "@/types/ugcNet";
import type { CUETUGQuestion } from "@/types/cuetUg";

const RichText = dynamic(() => import("@/components/math/MathRenderer").then(m => m.RichText));
type Index = Record<string, PYQQuestion | UGCNETQuestion | CUETUGQuestion>;
const loaders = {
  pg: () => import("@/data/pyqs").then(m => m.PYQ_BY_ID),
  ugc: () => import("@/data/ugcNetPyqs").then(m => m.UGC_NET_BY_ID),
  ug: () => import("@/data/cuetUgPyqs").then(m => m.CUET_UG_BY_ID),
};
type Source = keyof typeof loaders;

export default function Bookmarks() {
  const { state, hydrated, togglePyqBookmark, toggleUgcBookmark, toggleCuetUgBookmark } = useStudyStore();
  const [filter, setFilter] = useState("All exams");
  const [query, setQuery] = useState("");
  const [indexes, setIndexes] = useState<Partial<Record<Source, Index>>>({});
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const banks = [
    { label: "CUET PG", ids: state.bookmarkedPyqIds, source: "pg", toggle: togglePyqBookmark, path: "/?tab=drill&" },
    { label: "UGC NET", ids: state.bookmarkedUgcIds, source: "ugc", toggle: toggleUgcBookmark, path: "/ugc-net?" },
    { label: "CUET UG", ids: state.bookmarkedCuetUgIds, source: "ug", toggle: toggleCuetUgBookmark, path: "/cuet-ug?" },
  ] as const;
  const visible = banks.filter(b => b.ids.length && (filter === "All exams" || b.label === filter));
  const missing = visible.filter(b => !indexes[b.source]).map(b => b.source).join(",");
  useEffect(() => {
    if (!missing) return;
    let active = true;
    setFailed(false);
    const sources = missing.split(",") as Source[];
    Promise.all(sources.map(async source => [source, await loaders[source]()] as const))
      .then(entries => {
        if (active) setIndexes(prev => ({...prev, ...Object.fromEntries(entries)}));
      })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [missing, retry]);

  const saved = visible.flatMap(bank => bank.ids.slice().reverse().flatMap(id => {
    const q = indexes[bank.source]?.[id];
    if (!q?.prompt) return [];
    const source = "qNum" in q ? q.year + " · " + q.shiftLabel + " · Q" + q.qNum :
      q.paperTitle + " · Q" + q.paperQNum;
    return [{ bank, id, title: bank.label + " · " + source, prompt: q.prompt }];
  }));
  const filtered = saved.filter(item =>
    (item.title + " " + item.prompt).toLowerCase().includes(query.toLowerCase().trim()));
  return <div className="ap-personal">
    <h1>Bookmarks</h1><p>Revisit saved questions from all three exam banks.</p>
    <div className="my-5 flex flex-wrap gap-3">
      <label className="ap-panel flex min-w-0 flex-1 items-center gap-2 !p-3"><Search size={17}/>
        <input type="search" className="min-w-0 flex-1 text-sm" aria-label="Search bookmarks" placeholder="Search bookmarks" value={query} onChange={e => setQuery(e.target.value)}/>
      </label>
      <select aria-label="Exam bank" className="ap-panel !p-3 text-sm" value={filter} onChange={e => setFilter(e.target.value)}>
        <option>All exams</option>{banks.map(b => <option key={b.label}>{b.label}</option>)}
      </select>
    </div>
    <div className="grid gap-3">
      {filtered.map(({id, bank, title, prompt}) => <article className="ap-panel flex items-start gap-3" key={bank.label + id}>
        <Link className="min-w-0 flex-1 text-sm leading-relaxed hover:underline" href={bank.path + "qId=" + encodeURIComponent(id)} prefetch={false}>
          <span className="mb-2 block text-xs font-semibold text-[var(--accent)]">{title}</span>
          <RichText text={prompt}/>
        </Link>
        <button className="ap-icon" title="Remove bookmark" aria-label={"Remove bookmark for " + title} onClick={() => bank.toggle(id)}><BookmarkMinus/></button>
      </article>)}
      {missing && failed && <div className="ap-empty" role="alert">
        Couldn’t load the saved questions.
        <button className="ap-btn" onClick={() => setRetry(n => n + 1)}>Try again</button>
      </div>}
      {(!hydrated || (!!missing && !failed)) && <div role="status" className="ap-panel">Loading bookmarks…</div>}
      {hydrated && !missing && !filtered.length && <div className="ap-empty"><Bookmark/>
        {banks.some(bank => bank.ids.length) ? <><h3>No matching bookmarks</h3><button className="ap-btn" onClick={() => {setQuery("");setFilter("All exams");}}>Clear filters</button></> :
        <><h3>No bookmarks yet</h3><span>Use the bookmark button on a question to save it here.</span><Link className="ap-btn primary" href="/?tab=drill">Browse questions</Link></>}
      </div>}
    </div>
  </div>;
}
