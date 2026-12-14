"use client";
import {useMemo,useState} from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import DOMPurify from "dompurify";
import type {Components} from "react-markdown";
import {calculate,type Calculator,type Chart,type Quiz} from "@/lib/chapters/model";
import type {Revision} from "@/lib/chapters/db";

export function Prose({text,id=""}:{text:string;id?:string}){
  const headings:Components={};
  for(const tag of ["h1","h2","h3","h4","h5","h6"] as const){
    const Heading=tag;
    headings[tag]=({children,node})=><Heading id={id ? id+"-line-"+node?.position?.start.line : undefined}>{children}</Heading>;
  }
  return <div className="chapter-prose"><Markdown skipHtml remarkPlugins={[remarkGfm,remarkMath]} rehypePlugins={[[rehypeKatex,{trust:false,maxSize:20,maxExpand:1000}]]}
    components={{...headings,img:({alt})=><span>{alt}</span>,a:({children,href})=><a href={href} rel="noopener noreferrer">{children}</a>}}>{text}</Markdown></div>;
}
export function Callout({kind,text}:{kind:"tip"|"warning";text:string}){
  return <aside className={"chapter-callout "+kind}><strong>{kind==="tip"?"Examination tip":"Warning"}</strong><Prose text={text}/></aside>;
}
export function Diagram({uri,alt}:{uri:string;alt:string}){
  const src=useMemo(()=>{
    try{
      const split=uri.indexOf(","),body=uri.slice(split+1);
      const xml=/;base64/i.test(uri.slice(0,split))?new TextDecoder().decode(Uint8Array.from(atob(body),c=>c.charCodeAt(0))):decodeURIComponent(body);
      const safe=DOMPurify.sanitize(xml,{USE_PROFILES:{svg:true},FORBID_TAGS:["style","image","use","foreignObject","a","animate","set"],FORBID_ATTR:["href","xlink:href","style"]});
      const doc=new DOMParser().parseFromString(safe,"image/svg+xml");
      if(doc.documentElement.localName!=="svg")return "";
      return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(safe);
    }catch{return ""}
  },[uri]);
  return src?<img src={src} alt={alt} className="chapter-diagram"/>:<p role="status">Diagram unavailable. {alt}</p>;
}
export function CalculatorPanel({block}:{block:Calculator}){
  const [values,setValues]=useState(()=>Object.fromEntries(block.inputs.map(i=>[i.key,String(i.default)])));
  const valid=block.inputs.every(i=>values[i.key]?.trim()!=="" && Number.isFinite(Number(values[i.key])) && Number(values[i.key])>=(i.min??-Infinity) && Number(values[i.key])<=(i.max??Infinity));
  const result=calculate(block.component,Object.fromEntries(Object.entries(values).map(([k,v])=>[k,Number(v)])));
  return <><div className="chapter-inputs">{block.inputs.map(i=><label key={i.key}>{i.label} {i.unit}<input type="number" min={i.min} max={i.max} step={i.step??"any"} value={values[i.key]} onChange={e=>setValues({...values,[i.key]:e.target.value})}/></label>)}</div>
    {valid && Object.values(result).every(Number.isFinite)?<dl className="chapter-results">{block.outputs.map(o=><div key={o.key}><dt>{o.label}</dt><dd>{Number(result[o.key].toFixed(4)).toLocaleString("en-IN",{maximumFractionDigits:4})}</dd></div>)}</dl>:<p role="status">Enter valid values within the indicated limits.</p>}</>;
}
const palette=["#6751cf","#148e80","#c46e20","#4c80bd","#b25689"];
export function ChartPanel({block:b}:{block:Chart}){
  const stacked=b.chartType==="stackedBar";
  const bounds=b.data.map(row=>{
    const vals=b.series.map(s=>Number(row[s.key]));
    return stacked?[vals.reduce((v,n)=>v+Math.min(0,n),0),vals.reduce((v,n)=>v+Math.max(0,n),0)]:[Math.min(0,...vals),Math.max(0,...vals)];
  });
  const low=Math.min(0,...bounds.map(v=>v[0])),high=Math.max(0,...bounds.map(v=>v[1])),range=high-low||1;
  const x=(n:number)=>12+476*(n-low)/range;
  return <><div className="chart-legend">{b.series.map((s,i)=><span key={s.key}><i style={{background:palette[i%palette.length]}}/>{s.label}</span>)}</div>
    {b.data.map((r,j)=>{let positive=0,negative=0;return <div key={j} className="chart-row"><span>{r[b.xKey]}</span><svg viewBox={"0 0 500 "+(stacked?26:b.series.length*20+6)} role="img" aria-label={b.series.map(s=>s.label+" "+r[s.key]).join(", ")}>
      {b.series.map((s,i)=>{const n=Number(r[s.key]);const start=stacked?(n<0?negative:positive):0;if(n<0)negative+=n;else positive+=n;
        return <rect key={s.key} x={x(Math.min(start,start+n))} y={stacked?3:i*20+3} width={476*Math.abs(n)/range} height={17} fill={palette[i%palette.length]}/>})}
      <line x1={x(0)} x2={x(0)} y1="0" y2="100%" stroke="currentColor"/></svg></div>})}
    <details><summary>Chart data</summary><div className="chapter-prose"><table><thead><tr><th>{b.xKey}</th>{b.series.map(s=><th key={s.key}>{s.label}</th>)}</tr></thead><tbody>{b.data.map((r,i)=><tr key={i}><th>{r[b.xKey]}</th>{b.series.map(s=><td key={s.key}>{r[s.key]}</td>)}</tr>)}</tbody></table></div></details></>;
}
export type Save=(changes:Revision)=>Promise<void>;
export function QuizPanel({quiz,revision,save}:{quiz:Quiz;revision:Revision;save:Save}){
  const [visible,setVisible]=useState<Record<string,boolean>>({});
  const attempt=Number(revision["attempt:"+quiz.id]??1);
  const prefix="quiz:"+JSON.stringify([quiz.id,attempt])+":";
  const scored=quiz.mode==="scored",submitted=revision[prefix+"submitted"]===true;
  const answers=quiz.questions.map(q=>revision[prefix+"answer:"+q.id]);
  const score=quiz.questions.reduce((sum,q,i)=>sum+(typeof answers[i]!=="number"?0:answers[i]===q.correctAnswer?4:-1),0);
  return <>{scored && <p>Correct +4 · Incorrect −1 · Unattempted 0 · Attempt {attempt}</p>}
    {quiz.questions.map((q,i)=>{const show=(!scored||submitted)&&visible[q.id];
      return <fieldset key={q.id}><legend>Question {q.number} · {q.format.replaceAll("_"," ")}</legend>
        <p className="source-line">{[q.source.type.replaceAll("_"," "),q.source.exam,q.source.year,q.source.paper,q.source.questionNumber!==undefined?"Q"+q.source.questionNumber:"",q.source.referenceId,q.source.verification].filter(Boolean).join(" · ")}</p>
        <Prose text={q.question}/>{q.options.map((o,n)=><label className="chapter-option" key={n}><input type="radio" disabled={submitted} checked={answers[i]===n} name={prefix+q.id} onChange={()=>void save({[prefix+"answer:"+q.id]:n})}/><Prose text={o}/></label>)}
        {!submitted && typeof answers[i]==="number" && <button onClick={()=>void save({[prefix+"answer:"+q.id]:false})}>Clear choice</button>}
        {(!scored||submitted)&&<button aria-expanded={!!show} onClick={()=>setVisible({...visible,[q.id]:!visible[q.id]})}>{show?"Hide explanation":"Reveal answer"}</button>}
        {show&&<aside className="chapter-callout tip"><strong>Correct answer · {String.fromCharCode(65+q.correctAnswer)}</strong><Prose text={q.options[q.correctAnswer]}/><Prose text={q.explanation}/></aside>}
      </fieldset>})}
    {scored && (submitted?<div role="status"><strong>Score {score} / {quiz.questions.length*4}</strong><button onClick={()=>{setVisible({});void save({["attempt:"+quiz.id]:attempt+1})}}>New attempt</button></div>:<button className="ap-btn primary" onClick={()=>void save({[prefix+"submitted"]:true,[prefix+"score"]:score})}>Submit mock</button>)}
    {attempt>1 && <details><summary>Previous scores</summary>{Array.from({length:attempt-1},(_,i)=><p key={i}>Attempt {i+1} · {revision["quiz:"+JSON.stringify([quiz.id,i+1])+":score"]} / {quiz.questions.length*4}</p>)}</details>}</>;
}
