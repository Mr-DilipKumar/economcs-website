"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Bookmark, Download, Upload } from "lucide-react";
import { parseChapter, parseStudyNotesHtml, MAX_BYTES, type Chapter } from "@/lib/chapters/model";
import { importChapter, listChapters, loadRevision, saveRevision, type Revision } from "@/lib/chapters/db";
import { CalculatorPanel, Callout, ChartPanel, Diagram, Prose, QuizPanel } from "./Blocks";

function Reader({chapter:c}:{chapter:Chapter}){
  const [rev,setRev]=useState<Revision|null>(null),[index,setIndex]=useState(0),[error,setError]=useState("");
  const section=c.sections[index];
  useEffect(()=>{let active=true;loadRevision(c.id).then(r=>{if(active){setRev(r);const pos=c.sections.findIndex(s=>s.id===r.lastSection);setIndex(Math.max(0,pos))}}).catch(()=>setError("Reading progress could not be loaded."));return()=>{active=false}},[c]);
  const writes=useRef(Promise.resolve());
  async function save(changes:Revision){
    setRev(prev=>({...prev,...changes}));
    try{const pending=writes.current.then(()=>saveRevision(c.id,changes));writes.current=pending.catch(()=>{});await pending;}
    catch{setError("Changes are visible in this session, but a progress update could not be saved. Check browser storage before closing.")}
  }
  const go=(n:number)=>{setIndex(n);void save({lastSection:c.sections[n].id});};
  function download(){
    const url=URL.createObjectURL(new Blob([JSON.stringify(c,null,2)],{type:"application/json"}));
    const link=document.createElement("a");link.href=url;link.download=c.id.replace(/[^a-z0-9._-]/gi,"_")+".json";link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
  }
  if(!rev)return <p role="status">{error||"Loading chapter…"}</p>;
  const done=c.sections.filter(s=>rev["done:"+s.id]).length;
  return <div className="chapter-reader"><div className="chapter-head">
    <p>{c.subject} / Unit {c.unit}</p><h2>{c.title}</h2>
    <div className="chapter-actions"><button className="ap-btn" onClick={download}><Download/>Export JSON</button>
    <span>{done} of {c.sections.length} sections revised</span><progress value={done} max={c.sections.length} aria-label="Chapter revision progress"/></div>
  </div>
  {error&&<p role="alert">{error}</p>}
  <label className="chapter-field">Section<select aria-label="Section" value={index} onChange={e=>go(Number(e.target.value))}>{c.sections.map((s,i)=><option key={s.id} value={i}>{rev["mark:"+s.id]?"★ ":""}{rev["done:"+s.id]?"✓ ":""}{s.number}. {s.title}</option>)}</select></label>
  <article className="chapter-article" key={section.id}><div className="chapter-heading"><h3>{section.number}. {section.title}</h3>
    <button className="ap-btn" aria-pressed={!!rev["mark:"+section.id]} onClick={()=>void save({["mark:"+section.id]:!rev["mark:"+section.id]})}><Bookmark/>{rev["mark:"+section.id]?"Bookmarked":"Bookmark section"}</button></div>
    <details><summary>Section outline</summary><ul>{section.blocks.flatMap(b=>b.type==="markdown"?b.content.split(/\r?\n/).flatMap((line,i)=>{
      const h=/^#{1,6}\s+(.+)/.exec(line);return h?[<li key={b.id+i}><a href={"#"+encodeURIComponent(b.id+"-line-"+(i+1))}>{h[1]}</a></li>]:[];
    }):[<li key={b.id}><a href={"#"+encodeURIComponent("block-"+b.id)}>{"title" in b?b.title:b.type}</a></li>])}</ul></details>
    {section.blocks.map(b=><div className="chapter-block" key={b.id} id={"block-"+b.id}>
      {"title" in b&&<h4>{b.title}</h4>}
      {b.type==="markdown"?<Prose text={b.content} id={b.id}/>:b.type==="tip"||b.type==="warning"?<Callout kind={b.type} text={b.content}/>:b.type==="diagram"?<Diagram uri={b.dataUri} alt={b.alt}/>:b.type==="quiz"?<QuizPanel quiz={b} revision={rev} save={save}/>:b.type==="calculator"?<CalculatorPanel block={b}/>:b.type==="chart"?<ChartPanel block={b}/>:b.type==="checklist"?b.items.map(i=><label key={i.id} className="chapter-option"><input type="checkbox" checked={Boolean(rev["check:"+i.id]??i.checked)} onChange={e=>void save({["check:"+i.id]:e.target.checked})}/>{i.label}</label>):null}
    </div>)}
    <div className="chapter-actions"><label><input type="checkbox" checked={!!rev["done:"+section.id]} onChange={e=>void save({["done:"+section.id]:e.target.checked})}/> Mark section revised</label>
    {index+1<c.sections.length&&<button className="ap-btn" onClick={()=>{go(index+1);document.querySelector(".chapter-field")?.scrollIntoView()}}>Next section →</button>}</div>
  </article><details><summary>Chapter references</summary>{c.references.map(r=><p key={r.id}><b>{r.id}</b> · {r.title} · {r.location}</p>)}</details></div>;
}

export default function Library(){
  const [library,setLibrary]=useState<Chapter[]>([]),[selected,setSelected]=useState(""),[paste,setPaste]=useState(false),[raw,setRaw]=useState(""),[message,setMessage]=useState(""),[busy,setBusy]=useState(false);
  const fileInput=useRef<HTMLInputElement>(null),htmlInput=useRef<HTMLInputElement>(null),locked=useRef(false);
  useEffect(()=>{let active=true;listChapters().then(d=>{if(active){setLibrary(d);const wanted=new URLSearchParams(window.location.search).get("chapter");setSelected(d.find(c=>c.id===wanted)?.id??d[0]?.id??"")}}).catch(()=>setMessage("The chapter database could not be opened."));return()=>{active=false}},[]);
  async function ingest(read:()=>Promise<string>){
    if(locked.current)return;
    locked.current=true;setBusy(true);setMessage("");
    try{const chapter=parseChapter(await read());const added=await importChapter(chapter);setLibrary(await listChapters());setSelected(chapter.id);setRaw("");setPaste(false);setMessage(added?"Chapter imported.":"This chapter is already in your library.")}
    catch(e){setMessage(e instanceof Error?e.message:"Import failed.")}
    finally{locked.current=false;setBusy(false)}
  }
  async function ingestHtml(f?:File){if(!f)return;if(f.size>MAX_BYTES){setMessage("Chapter exceeds the 8 MB import limit.");return}setBusy(true);setMessage("");try{const chapter=parseStudyNotesHtml(await f.text());const added=await importChapter(chapter);setLibrary(await listChapters());setSelected(chapter.id);setMessage(added?`Imported ${chapter.sections.length} topics from ${f.name}.`:"This chapter is already in your library.")}catch(e){setMessage(e instanceof Error?e.message:"Import failed.")}finally{setBusy(false)}}
  const file=(f?:File)=>{if(f)void ingest(async()=>{if(f.size>MAX_BYTES)throw new Error("Chapter exceeds the 8 MB import limit.");return f.text()})};
  const current=library.find(c=>c.id===selected);
  return <div className="ap-personal chapter-library"><h1>Chapter library</h1><p>Import structured economics notes, practice questions and interactive diagrams.</p>
    <section className="chapter-import" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f?.name.toLowerCase().endsWith(".html"))void ingestHtml(f);else file(f)}}>
      <Upload size={24}/><h2>Import study notes</h2><p>Drop an HTML notes package or JSON chapter here.</p><div className="chapter-actions"><button disabled={busy} className="ap-btn primary" onClick={()=>htmlInput.current?.click()}>Choose HTML</button><input ref={htmlInput} type="file" accept=".html,text/html" hidden aria-label="Upload HTML study notes" onChange={e=>{void ingestHtml(e.target.files?.[0]);e.target.value=""}}/><button disabled={busy} className="ap-btn" onClick={()=>fileInput.current?.click()}>Choose JSON</button>
      <input ref={fileInput} type="file" accept=".json,application/json" aria-label="Upload chapter JSON" hidden onChange={e=>{file(e.target.files?.[0]);e.target.value=""}}/>
      <button className="ap-btn" disabled={busy} onClick={()=>setPaste(!paste)}>Paste JSON</button>
      <button className="ap-btn" disabled={busy} onClick={()=>void ingest(async()=>{const res=await fetch("/chapters/national-income-accounting.json");if(!res.ok)throw new Error("Sample chapter unavailable.");return res.text()})}><BookOpen/>Import sample chapter</button></div>
      {paste&&<form onSubmit={e=>{e.preventDefault();void ingest(async()=>raw)}}><label>Chapter JSON<textarea required value={raw} onChange={e=>setRaw(e.target.value)} autoFocus placeholder="Paste the chapter from your clipboard"/></label><button className="ap-btn primary" disabled={busy}>Import pasted chapter</button></form>}
    </section><p role="status">{busy?"Validating chapter…":message}</p>
    {!!library.length&&<label className="chapter-field">Your chapters<select aria-label="Your chapters" value={selected} onChange={e=>setSelected(e.target.value)}>{Array.from(new Set(library.map(c=>JSON.stringify([c.subject,c.unit])))).sort().map(group=>{const [subject,unit]=JSON.parse(group);return <optgroup key={group} label={subject+" / Unit "+unit}>{library.filter(c=>c.subject===subject&&c.unit===unit).map(c=><option value={c.id} key={c.id}>{c.title}</option>)}</optgroup>})}</select></label>}
    {current&&<Reader key={current.id} chapter={current}/>}
  </div>
}
