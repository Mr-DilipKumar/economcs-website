"use client";

import { createContext, useMemo, useState } from "react";
import Markdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import { unified } from "unified";
import remarkParse from "remark-parse";
import type { Root } from "mdast";
import type { JsonNoteRecord } from "@/types/jsonNote";
import "./markdown-study.css";

const TaskOffset=createContext(0);

// Recognize only the native disclosure pattern. All other raw HTML is ignored.
function splitAnswers(source: string) {
  const pieces: {body:string; summary?:string}[] = [];
  const nodes = unified().use(remarkParse).parse(source).children;
  let cursor=0;
  for(let i=0;i<nodes.length;i++){
    const node=nodes[i];
    if(node.type!=="html") continue;
    const open=/^<details\s*>\s*(?:<summary>([\s\S]*?)<\/summary>)?\s*$/i.exec(node.value.trim());
    if(!open) continue;
    const end = nodes.findIndex((n,j)=>j>i && n.type==="html" && /^<\/details>$/i.test(n.value.trim()));
    if(end<0) continue;
    pieces.push({body:source.slice(cursor,node.position!.start.offset)});
    pieces.push({summary:open[1]?.replace(/<[^>]*>/g,"").trim()||"Show details",body:source.slice(node.position!.end.offset,nodes[end].position!.start.offset)});
    cursor=nodes[end].position!.end.offset!;
    i=end;
  }
  pieces.push({body:source.slice(cursor)});
  return pieces;
}

function displayEquations() {
  return (root:Root)=>{
    for(const p of root.children){
      if(p.type!=="paragraph" || p.children.length!==1) continue;
      const math=p.children[0];
      if(math.type==="inlineMath" && math.position && math.position.end.offset! - math.position.start.offset! >= math.value.length+4){
        math.data={...math.data,hName:"code",hProperties:{className:["language-math","math-display"]}};
      }
    }
  };
}

export default function MarkdownStudy({note}:{note:JsonNoteRecord}){
  const [index,setIndex]=useState(0);
  const [picks,setPicks]=useState<Record<string,boolean>>({});
  const selected=Math.min(index,note.sections.length-1);
  const section=note.sections[selected];
  const pieces=useMemo(()=>splitAnswers(section.blocks.map(b=>"content" in b?b.content:"").join("\n\n")),[section]);
  return <section className="markdown-study ap-panel">
    <div className="md-controls">
      <label>Study section<select value={selected} onChange={e=>setIndex(Number(e.target.value))}>
        {note.sections.map((s,i)=><option key={s.id} value={i}>{i+1}. {s.title}</option>)}</select></label>
      <div><button className="ap-btn" disabled={!selected} onClick={()=>setIndex(selected-1)}>Previous</button>
      <button className="ap-btn" disabled={selected===note.sections.length-1} onClick={()=>setIndex(selected+1)}>Next</button></div>
    </div>
    <h2>{section.title}</h2>
    {pieces.map((piece,i)=>{
      const content=<Markdown skipHtml remarkPlugins={[remarkGfm,remarkMath,displayEquations]} rehypePlugins={[[rehypeKatex,{trust:false,maxExpand:1000,maxSize:20}]]}
        components={{
          table:({children})=><div className="md-table"><table>{children}</table></div>,
          img:({src,alt})=>{ const valid=typeof src==="string" && (/^https:\/\//i.test(src) || /^production_theory_assets\/[a-z0-9_-]+\.(png|jpe?g|webp)$/i.test(src)); return valid ? <img src={/^https:\/\//i.test(src!) ? src! : "/"+src!} alt={alt||""} loading="lazy" referrerPolicy="no-referrer"/> : <span className="md-image-note">Image · {alt || "Illustration"}<small>Image file unavailable or unsupported</small></span>; },
          li:({children,node})=><li><TaskOffset.Provider value={node?.position?.start.offset??0}>{children}</TaskOffset.Provider></li>,
          input:({checked})=><TaskOffset.Consumer>{offset=>{
            const key=section.id+"-"+i+"-"+offset;
            return <input type="checkbox" aria-label="Mark this item" checked={picks[key]??!!checked} onChange={e=>setPicks(prev=>({...prev,[key]:e.target.checked}))}/>;
          }}</TaskOffset.Consumer>
        }}>{piece.body}</Markdown>;
      return piece.summary?<details key={section.id+"-"+i}><summary>{piece.summary}</summary>{content}</details>:<div key={section.id+"-"+i}>{content}</div>
    })}
  </section>
}



