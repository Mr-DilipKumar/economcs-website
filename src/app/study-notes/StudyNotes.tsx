'use client';
import {useEffect,useRef,useState} from 'react';
import {loadNotes,readNoteFile,validateNotes,webpageNotes,putNotes,saveProgress,deleteNotes,exportFile,type Notes,type Entry,type Progress,type Question} from '@/lib/studyNotes';
import {FileViewer} from './FileViewer';
import {Content,Prose} from './Content';
import {WebpageFrame} from './WebpageFrame';

function Questions({questions,entry,save,mock=false}:{questions:Question[];entry:Entry;save:(p:Progress)=>void;mock?:boolean}){
 const [answers,setAnswers]=useState<Record<string,number>>({}),[revealed,setRevealed]=useState<string[]>([]),[submitted,setSubmitted]=useState(false),[practice,setPractice]=useState(false),[review,setReview]=useState<string[]>([]);
 const p=entry.progress,scoring=entry.document.mock_test?.scoring??{correct:4,incorrect:-1,unattempted:0};
 const correct=questions.filter(q=>answers[q.id]===q.answer).length,attempted=questions.filter(q=>answers[q.id]!==undefined).length,score=correct*scoring.correct+(attempted-correct)*scoring.incorrect+(questions.length-attempted)*scoring.unattempted;
 const record=(qs:Question[])=>save({...p,answers:{...p.answers,...Object.fromEntries(qs.filter(q=>answers[q.id]!==undefined).map(q=>[q.id,answers[q.id]]))},history:[...p.history,{date:new Date().toISOString(),id:mock?'mock':'practice',score:mock?score:qs.filter(q=>answers[q.id]===q.answer).length,total:mock?questions.length*scoring.correct:qs.length}]});
 return <section className="sn-questions"><h2>{mock?'Mock test':'Topic practice'}</h2>{!mock&&<label><input type="checkbox" checked={practice} onChange={e=>{setPractice(e.target.checked);setRevealed([])}}/> Practice mode: reveal after submitting</label>}{mock&&<p>Correct {scoring.correct} · Incorrect {scoring.incorrect} · Unattempted {scoring.unattempted}</p>}
 <nav className="sn-actions" aria-label="Question palette">{questions.map((q,i)=><a key={q.id} href={'#q-'+encodeURIComponent(q.id)}>{review.includes(q.id)?'★ ':''}{i+1}{answers[q.id]!==undefined?' ✓':''}</a>)}</nav>
 {questions.map((q,i)=>{const show=submitted||revealed.includes(q.id);return <fieldset id={'q-'+encodeURIComponent(q.id)} key={q.id}><legend>Question {i+1}</legend><Prose text={q.stem}/><p className="sn-muted">{q.origin}</p>{q.options.map((o,n)=><label key={n} className={'sn-option '+(show&&n===q.answer?'sn-correct':show&&answers[q.id]===n?'sn-wrong':'')}><input type="radio" name={q.id} checked={answers[q.id]===n} disabled={submitted} onChange={()=>setAnswers({...answers,[q.id]:n})}/><Prose text={o}/></label>)}<div className="sn-actions"><button disabled={submitted} onClick={()=>{const a={...answers};delete a[q.id];setAnswers(a)}}>Clear response</button><button onClick={()=>setReview(review.includes(q.id)?review.filter(x=>x!==q.id):[...review,q.id])}>{review.includes(q.id)?'Unmark review':'Mark for review'}</button><button aria-pressed={p.bookmarks.includes(q.id)} onClick={()=>save({...p,bookmarks:p.bookmarks.includes(q.id)?p.bookmarks.filter(x=>x!==q.id):[...p.bookmarks,q.id]})}>Bookmark</button><button aria-pressed={p.difficult.includes(q.id)} onClick={()=>save({...p,difficult:p.difficult.includes(q.id)?p.difficult.filter(x=>x!==q.id):[...p.difficult,q.id]})}>Difficult</button>{!mock&&!practice&&<button onClick={()=>{if(!show)record([q]);setRevealed(show?revealed.filter(x=>x!==q.id):[...revealed,q.id])}}>{show?'Hide explanation':'Check / reveal answer'}</button>}</div>{show&&<aside className="sn-feedback"><strong>Correct answer: {String.fromCharCode(65+q.answer)}</strong><Prose text={q.explanation}/></aside>}</fieldset>})}
 {(mock||practice)&&!submitted&&<button className="ap-btn primary" onClick={()=>{if(window.confirm(`Submit ${attempted} answered and ${questions.length-attempted} unattempted questions?`)){record(questions);setSubmitted(true)}}}>Submit test</button>}{submitted&&<p role="status">{mock?`Score ${score} / ${questions.length*scoring.correct}. `:''}{correct} correct · {attempted-correct} incorrect · {questions.length-attempted} unattempted · Accuracy {attempted?Math.round(correct/attempted*100):0}%</p>}<button onClick={()=>{setAnswers({});setSubmitted(false);setRevealed([])}}>Retry</button><details><summary>Attempt history</summary>{p.history.slice().reverse().map((h,i)=><p key={i}>{new Date(h.date).toLocaleString()} · {h.id} · {h.score}/{h.total}</p>)}</details></section>;
}

export default function StudyNotes(){
 const [entries,setEntries]=useState<Entry[]>([]),[selected,setSelected]=useState(''),[topic,setTopic]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false),[ready,setReady]=useState(false),[query,setQuery]=useState(''),[subject,setSubject]=useState(''),[mode,setMode]=useState('library'),[size,setSize]=useState(17),[wide,setWide]=useState(false),[outline,setOutline]=useState(false),[revisionOnly,setRevisionOnly]=useState(false),[webUrl,setWebUrl]=useState('');
 const file=useRef<HTMLInputElement>(null),backup=useRef<HTMLInputElement>(null),writes=useRef(Promise.resolve());
 const refresh=async()=>setEntries(await loadNotes());
 useEffect(()=>{loadNotes().then(setEntries).catch(e=>setMessage(e.message)).finally(()=>setReady(true))},[]);
 const entry=entries.find(e=>e.document.id===selected),section=entry?.document.sections.find(s=>s.id===topic)??entry?.document.sections[0];
 function save(p:Progress){if(!entry)return;const id=entry.document.id;setEntries(all=>all.map(e=>e.document.id===id?{...e,progress:p}:e));writes.current=writes.current.then(()=>saveProgress(id,p)).catch(e=>setMessage('Could not save progress: '+e.message));}
 function open(e:Entry){
  setSelected(e.document.id);
  setTopic(e.progress.last??e.document.sections[0].id);
  setOutline(false);
  setMode('reader');
  window.scrollTo({top:0});
 }

 async function importNotes(sources: Array<{name:string; read:()=>Promise<Notes>}>){
  if(!sources.length||busy)return;
  setBusy(true);
  const imported=new Map<string,Entry>();
  const errors:string[]=[];
  try{
   await writes.current;
   for(const source of sources){
    setMessage('Opening '+source.name+'…');
    try{
     const note=await source.read();
     const saved=await putNotes(note);
     imported.set(saved.document.id,saved);
    }catch(error){
     errors.push(source.name+' — '+(error as Error).message);
    }
   }
   const first=imported.values().next().value;
   if(first){
    setEntries(current=>[...current.filter(item=>!imported.has(item.document.id)),...imported.values()]);
    setQuery('');
    setSubject('');
    open(first);
   }
   if(imported.size>1)errors.unshift(imported.size+' notes opened. Find them in Library.');
   setMessage(errors.join('\n'));
  }finally{setBusy(false);}
 }

 function files(list: File[]){
  return importNotes(list.map(file=>({name:file.name,read:()=>readNoteFile(file)})));
 }

 function importWebpage(input:string){
  const address=input.trim();
  if(!address)return;
  const url=/^[a-z][a-z\d+.-]*:\/\//i.test(address)?address:'https://'+address.replace(/^\/\//,'');
  return importNotes([{name:address,read:async()=>{
   const response=await fetch('/api/study-notes/webpage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url})});
   const data=await response.json() as {html?:string;url?:string;error?:string};
   if(!response.ok||typeof data.html!=='string'||!data.url){
    throw Error((data.error||'Could not fetch this webpage.')+' You can also import a browser archive (.mhtml).');
   }
   return webpageNotes({html:data.html,sourceUrl:data.url});
  }}]);
 }
 const go=(id:string)=>{setTopic(id);setOutline(false);if(entry)save({...entry.progress,last:id,studied:new Date().toISOString()})};
 if(!ready)return <p className="ap-personal">Loading Study Notes…</p>;
 return <div className="sn ap-personal"><header className="sn-header"><div><p className="sn-muted">YOUR LEARNING LIBRARY</p><h1>Study Notes</h1></div><div className="sn-actions"><button onClick={()=>{setMode('library');setSelected('')}}>Library</button><button onClick={()=>{setMode('bank');setRevisionOnly(false)}}>Question bank</button><button onClick={()=>{setMode('bank');setRevisionOnly(true)}}>Revision centre</button><button disabled={busy} onClick={()=>file.current?.click()}>Import notes</button><button onClick={()=>exportFile(entries,'study-notes-backup.json')}>Backup</button><button onClick={()=>backup.current?.click()}>Restore</button></div></header>
 <input ref={file} hidden type="file" multiple aria-label="Upload notes" onChange={e=>{void files(Array.from(e.target.files??[]));e.target.value=''}}/><input ref={backup} hidden type="file" aria-label="Restore backup" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;try{const raw:unknown=JSON.parse(await f.text());if(!Array.isArray(raw))throw Error('Expected a Study Notes backup.');const docs=raw.map(x=>validateNotes(x.document));if(!window.confirm(`Restore ${docs.length} chapters? Existing chapter IDs will be replaced.`))return;await writes.current;for(let i=0;i<docs.length;i++){await putNotes(docs[i],true);const p=raw[i].progress;if(p&&Array.isArray(p.done)&&Array.isArray(p.bookmarks)&&Array.isArray(p.difficult)&&Array.isArray(p.history)&&p.answers&&p.notes)await saveProgress(docs[i].id,p)}await refresh();setMessage('Backup restored.')}catch(err){setMessage((err as Error).message)}e.target.value=''}}/>
 {message&&<p role="status" className="sn-message">{message}</p>}{busy&&<progress aria-label="Import in progress"/>}
 {mode==='reader'&&entry?.temporary&&<p className="sn-message" role="status">Browser storage is unavailable or full. This note is open temporarily. Export a backup before reloading.</p>}
 {mode==='library'&&<><section className="sn-drop" onDragOver={e=>e.preventDefault()} onDrop={e=>{
    e.preventDefault();
    if(e.dataTransfer.files.length){void files(Array.from(e.dataTransfer.files));return;}
    const url=e.dataTransfer.getData('text/uri-list').split(/\r?\n/).find(line=>line&&!line.startsWith('#'));
    if(url){setWebUrl(url);void importWebpage(url);}
   }}>
    <h2>Import notes or a webpage</h2>
    <form className="sn-actions" onSubmit={e=>{e.preventDefault();void importWebpage(webUrl)}}>
     <input type="text" inputMode="url" autoComplete="url" className="sn-web-url" aria-label="Webpage URL" placeholder="https://example.com/article" value={webUrl} onChange={e=>setWebUrl(e.target.value)} required/>
     <button className="ap-btn primary" disabled={busy} type="submit">Import webpage</button>
    </form>
    <p className="sn-muted">For pages that need JavaScript or sign-in, open the page in Chrome or Edge and save it as <strong>Webpage, Single File</strong> (.mhtml). Then upload the saved file here.</p>
    <button disabled={busy} onClick={()=>file.current?.click()}>Choose files</button>
   </section><div className="sn-actions"><input aria-label="Search chapters" placeholder="Search chapters" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Subject filter" value={subject} onChange={e=>setSubject(e.target.value)}><option value="">All subjects</option>{Array.from(new Set(entries.map(e=>e.document.subject))).map(s=><option key={s}>{s}</option>)}</select></div><div className="sn-cards">{entries.filter(e=>(!subject||e.document.subject===subject)&&(e.progress.name??e.document.title).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>Number(!!b.progress.favorite)-Number(!!a.progress.favorite)||(a.progress.name??a.document.title).localeCompare(b.progress.name??b.document.title)).map(e=>{const d=e.document,p=e.progress;return <section className="sn-card" key={d.id}><p className="sn-muted">{d.webpage?'Saved webpage':`${d.subject} · Unit ${d.unit}`}</p><h2>{p.name??d.title}</h2>{e.temporary&&<p>Temporary copy · Export before reloading</p>}<p>{d.webpage?.sourceUrl??d.exams?.join(' · ')}</p>{!d.webpage&&<p>{d.sections.length} topics · {d.sections.flatMap(s=>s.questions??[]).length+(d.mock_test?.questions.length??0)} questions</p>}<progress value={p.done.length} max={d.sections.length}/><p>{Math.round(p.done.length/d.sections.length*100)}% complete · Last studied: {p.studied?new Date(p.studied).toLocaleDateString():'Not started'}</p>{!d.webpage&&<p>Latest mock: {p.history.filter(h=>h.id==='mock').at(-1)?.score??'Not attempted'}</p>}<div className="sn-actions"><button className="ap-btn primary" onClick={()=>open(e)}>{d.webpage?'Open webpage':'Continue studying'}</button><button onClick={async()=>{await saveProgress(d.id,{...p,favorite:!p.favorite});await refresh()}}>{p.favorite?'★ Favourite':'☆ Favourite'}</button><button onClick={()=>exportFile(d,d.id+'.json')}>Export</button><button onClick={async()=>{const name=window.prompt('Chapter display name',p.name??d.title);if(name?.trim()){await saveProgress(d.id,{...p,name:name.trim()});await refresh()}}}>Rename</button><button onClick={async()=>{if(window.confirm('Delete this item and its study progress? Export a backup first if needed.')){await deleteNotes(d.id);await refresh()}}}>Delete</button></div></section>})}</div></>}
 {mode==='reader'&&entry&&section&&<><div className="sn-actions"><button onClick={()=>setOutline(!outline)}>Contents</button>{!entry.document.webpage&&<label>Text size<input type="range" min="14" max="24" value={size} onChange={e=>setSize(Number(e.target.value))}/></label>}<button onClick={()=>setWide(!wide)}>{wide?'Comfortable width':'Wide reading'}</button><button onClick={()=>{if(document.fullscreenElement)void document.exitFullscreen();else void document.querySelector('.sn')?.requestFullscreen().catch(()=>setMessage('Full screen is unavailable in this browser.'))}}>Full screen</button></div><div className={'sn-reader '+(entry.document.webpage||entry.document.attachment?'sn-page-reader ':'')+(wide?'sn-wide':'')}><aside className={outline?'sn-outline open':'sn-outline'}><h2>{entry.progress.name??entry.document.title}</h2><progress value={entry.progress.done.length} max={entry.document.sections.length}/>{Array.from(new Set(entry.document.sections.map(s=>s.part??'Topics'))).map(part=><details open key={part}><summary>{part}</summary>{entry.document.sections.filter(s=>(s.part??'Topics')===part).map(s=><button className={s.id===topic?'active':''} key={s.id} onClick={()=>go(s.id)}>{entry.progress.done.includes(s.id)?'✓ ':''}{s.title}</button>)}</details>)}{entry.document.mock_test&&<button onClick={()=>setTopic('__mock')}>Final mock test</button>}</aside><main className="sn-reading" style={{fontSize:size}}>{topic==='__mock'&&entry.document.mock_test?<Questions key="mock" questions={entry.document.mock_test.questions} entry={entry} save={save} mock/>:<><p className="sn-muted">{entry.document.subject} / {entry.document.unit} / {section.part}</p><h1>{section.title}</h1>{entry.document.webpage?<WebpageFrame key={entry.document.id} {...entry.document.webpage} title={entry.document.title}/>:
     entry.document.attachment?<FileViewer key={entry.document.id} file={entry.document.attachment}/>:
     section.body_text!==undefined?<pre className="sn-file-text">{section.body_text}</pre>:<Content html={section.body_html}/>}{!!section.questions?.length&&<Questions key={section.id} questions={section.questions} entry={entry} save={save}/>}<div className="sn-actions"><label><input type="checkbox" checked={entry.progress.done.includes(section.id)} onChange={e=>save({...entry.progress,done:e.target.checked?[...entry.progress.done,section.id]:entry.progress.done.filter(x=>x!==section.id),studied:new Date().toISOString()})}/> Completed</label><button onClick={()=>save({...entry.progress,bookmarks:entry.progress.bookmarks.includes(section.id)?entry.progress.bookmarks.filter(x=>x!==section.id):[...entry.progress.bookmarks,section.id]})}>{entry.progress.bookmarks.includes(section.id)?'Remove bookmark':'Bookmark topic'}</button>{[-1,1].map(step=>{const s=entry.document.sections[entry.document.sections.indexOf(section)+step];return <button disabled={!s} key={step} onClick={()=>go(s.id)}>{step<0?'Previous':'Next'}</button>})}</div></>}</main><aside className="sn-personal"><details open><summary>Personal notes</summary><textarea aria-label="Personal topic notes" value={entry.progress.notes[section.id]??''} onChange={e=>save({...entry.progress,notes:{...entry.progress.notes,[section.id]:e.target.value}})}/></details><details><summary>Bookmarked topics</summary>{entry.document.sections.filter(s=>entry.progress.bookmarks.includes(s.id)).map(s=><button key={s.id} onClick={()=>go(s.id)}>{s.title}</button>)}</details><details><summary>References</summary>{entry.document.references?.map((r,i)=><p key={i}>{r.title} · {r.chapters}</p>)}</details></aside></div></>}
 {mode==='bank'&&<><h2>{revisionOnly?'Revision centre':'Question bank'}</h2><input aria-label="Search questions" value={query} placeholder="Search question or origin" onChange={e=>setQuery(e.target.value)}/>{entries.map(e=>{const qs=[...e.document.sections.flatMap(s=>s.questions??[]),...(e.document.mock_test?.questions??[])].filter(q=>(q.stem+' '+q.origin).toLowerCase().includes(query.toLowerCase())&&(!revisionOnly||e.progress.difficult.includes(q.id)||e.progress.bookmarks.includes(q.id)||(e.progress.answers[q.id]!==undefined&&e.progress.answers[q.id]!==q.answer)));return <section className="sn-card" key={e.document.id}><h3>{e.document.title}</h3><p>{qs.length} matching questions · {e.document.sections.length-e.progress.done.length} unfinished topics</p><button onClick={()=>open(e)}>Open chapter</button>{qs.map(q=><details key={q.id}><summary>{q.stem}</summary><p>{q.origin}</p><Prose text={q.explanation}/></details>)}</section>})}</>}
 </div>;
}
