import Ajv2020 from "ajv/dist/2020";
import schema from "./chapter.schema.json";

export interface Question {
  id:string; number:number; format:string; question:string; options:string[]; correctAnswer:number; explanation:string;
  source:{type:string; exam?:string; year?:number; paper?:string; questionNumber?:number; verification?:string; referenceId?:string};
}
interface Base { id:string }
export type Calculator = Base & {type:"calculator";title:string;component:string;inputs:{key:string;label:string;default:number;unit?:string;min?:number;max?:number;step?:number}[];outputs:{key:string;label:string;formula:string}[]};
export type Chart = Base & {type:"chart";title:string;chartType:"bar"|"stackedBar";xKey:string;series:{key:string;label:string}[];data:Record<string,string|number>[]};
export type Quiz = Base & {type:"quiz";title:string;mode:"reveal"|"scored";questions:Question[]};
export type Block = (Base & {type:"markdown"|"tip"|"warning";content:string}) | Calculator | Chart | Quiz |
 (Base & {type:"diagram";title:string;dataUri:string;alt:string}) |
 (Base & {type:"checklist";title:string;items:{id:string;label:string;checked:boolean}[]});
export interface Chapter {id:string;subject:string;unit:string;title:string;references:{id:string;title:string;location:string}[];sections:{id:string;number:number;title:string;blocks:Block[]}[]}

export function calculate(component:string, v:Record<string,number>):Record<string,number> {
  switch(component){
    case "national-income-conversion": {
      const nfia=v.received-v.paid, nit=v.tax-v.subsidies, gnpMP=v.gdp+nfia, ndpMP=v.gdp-v.depreciation, nnpMP=gnpMP-v.depreciation;
      return {nfia,nit,gnpMP,ndpMP,nnpMP,gdpFC:v.gdp-nit,ndpFC:ndpMP-nit,gnpFC:gnpMP-nit,ni:nnpMP-nit};
    }
    case "real-gdp-growth": {
      const ratio=(100+v.nomGrowth)/(100+v.infl);
      return {realGrowth:100*(ratio-1),approx:v.nomGrowth-v.infl,nominal:v.baseGDP*(1+v.nomGrowth/100),real:v.baseGDP*ratio};
    }
    case "open-economy-saving": {
      const sp=v.Y-v.TA+v.TR-v.C, sg=v.TA-v.TR-v.G, sn=sp+sg,nx=sn-v.I;
      return {sp,sg,sn,nx,sf:-nx};
    }
    default: throw new Error("Unsupported calculator component: "+component);
  }
}

const validate = new Ajv2020({strict:false,ownProperties:true}).compile<Chapter>(schema);
export const MAX_BYTES = 8*1024*1024;
export function parseStudyNotesHtml(raw:string):Chapter {
  if(new Blob([raw]).size>MAX_BYTES) throw new Error("Chapter exceeds the 8 MB import limit.");
  const doc=new DOMParser().parseFromString(raw,"text/html");
  const node=doc.getElementById("study-notes-data");
  if(!node || node.getAttribute("type")!=="application/json") throw new Error("No embedded study-notes-data JSON was found in this HTML file.");
  let source:any;try{source=JSON.parse(node.textContent||"")}catch{throw new Error("The embedded study notes are malformed JSON.")}
  if(source?.type!=="economics-study-notes"||typeof source.id!=="string"||!Array.isArray(source.sections)||!source.sections.length)throw new Error("Embedded study notes have an unsupported or incomplete schema.");
  const sections=source.sections.map((s:any,i:number)=>{
    if(typeof s.id!=="string"||typeof s.title!=="string"||typeof s.body_html!=="string")throw new Error(`Section ${i+1} is missing its ID, title or content.`);
    const fragment=new DOMParser().parseFromString(s.body_html,"text/html");
    fragment.querySelectorAll("script,iframe,object,embed,link,meta,base,form,input,button,video,audio,source").forEach(e=>e.remove());
    fragment.querySelectorAll("*").forEach(el=>{[...el.attributes].forEach(a=>{if(/^on/i.test(a.name)||["src","href","xlink:href"].includes(a.name.toLowerCase())&&!/^data:image\/svg\+xml/i.test(a.value))el.removeAttribute(a.name)});});
    fragment.querySelectorAll("svg").forEach(svg=>{svg.querySelectorAll("script,foreignObject,image,use,a").forEach(e=>e.remove());svg.querySelectorAll("*").forEach(el=>[...el.attributes].forEach(a=>{if(/^on/i.test(a.name)||/href/i.test(a.name))el.removeAttribute(a.name)}));});
    const html=fragment.body.innerHTML;
    const blocks:any[]=[{id:`${s.id}-content`,type:"markdown",content:html}];
    if(Array.isArray(s.questions)&&s.questions.length)blocks.push({id:`${s.id}-quiz`,type:"quiz",title:"Topic practice",mode:"reveal",questions:s.questions.map((q:any,n:number)=>({id:q.id,number:q.number??n+1,format:q.format??"mcq",question:q.stem,options:q.options,correctAnswer:q.answer,explanation:q.explanation||"",source:{type:q.origin?.toLowerCase().includes("pyq")?"pyq_adapted":"mock",exam:q.exam,year:q.year}}))});
    return {id:s.id,number:i+1,title:s.title,blocks};
  });
  if(source.mock_test?.questions?.length){const q=source.mock_test.questions;sections.push({id:"final-mock",number:sections.length+1,title:source.mock_test.title||"Final mock",blocks:[{id:"final-mock-quiz",type:"quiz",title:source.mock_test.title||"Final mock",mode:"scored",questions:q.map((x:any,n:number)=>({id:x.id,number:x.number??n+1,format:x.format??"mcq",question:x.stem,options:x.options,correctAnswer:x.answer,explanation:x.explanation||"",source:{type:"mock"}}))}]});}
  const converted={schemaVersion:"1.0",id:source.id,subject:source.subject||"Economics",unit:String(source.unit||""),title:source.title||"Study notes",answerIndexBase:0,references:(source.references||[]).map((r:any,i:number)=>({id:`ref-${i+1}`,title:r.title||"Reference",location:r.chapters||""})),sections};
  return parseChapter(JSON.stringify(converted));
}
export function parseChapter(raw:string):Chapter {
  if(new Blob([raw]).size>MAX_BYTES) throw new Error("Chapter exceeds the 8 MB import limit.");
  let chapter:unknown;
  try {chapter=JSON.parse(raw)} catch {throw new Error("Invalid JSON. Paste or upload a complete chapter document.")}
  if(!validate(chapter)){
    const errors=validate.errors ?? [];
    const error=errors.find(e=>e.keyword!=="const" && e.keyword!=="oneOf") ?? errors[0];
    throw new Error("Schema validation failed at "+(error?.instancePath||"/")+": "+error?.message);
  }
  const ids=new Set<string>();
  const unique=(id:string)=>{if(ids.has(id))throw new Error("Duplicate ID: "+id);ids.add(id)};
  const fail=(id:string,why:string)=>{throw new Error(id+": "+why)};
  for(const ref of chapter.references){
    if(![ref.id,ref.title,ref.location].every(x=>typeof x==="string"))throw new Error("References require text IDs, titles and locations.");
    unique(ref.id);
  }
  for(const section of chapter.sections){
    unique(section.id);
    for(const b of section.blocks){
      unique(b.id);
      if(b.type==="quiz")for(const q of b.questions){
        unique(q.id);
        if(q.correctAnswer>=q.options.length)fail(q.id,"answer index is outside the options.");
      }
      if(b.type==="checklist") b.items.forEach(item=>unique(item.id));
      if(b.type==="diagram" && !/^data:image\/svg\+xml(?:;charset=utf-8)?(?:;base64)?,/i.test(b.dataUri))fail(b.id,"an embedded SVG image is required.");
      if(b.type==="chart"){
        if(!b.series.every(s=>s && typeof s.key==="string" && typeof s.label==="string") ||
          !b.data.every(row=>row && ["string","number"].includes(typeof row[b.xKey]) && b.series.every(s=>Number.isFinite(row[s.key]))))
          fail(b.id,"chart series need labels and finite numeric values.");
      }
      if(b.type==="calculator"){
        if(b.inputs.some(i=>(i.unit!==undefined && typeof i.unit!=="string") || [i.min,i.max,i.step].some(x=>x!==undefined && !Number.isFinite(x))))fail(b.id,"invalid input limits or units.");
        const values=Object.assign(Object.create(null),Object.fromEntries(b.inputs.map(i=>[i.key,i.default])));
        const results=calculate(b.component,values);
        if(Object.values(results).some(x=>!Number.isFinite(x)) || b.outputs.some(o=>!Object.hasOwn(results,o.key)))fail(b.id,"calculator inputs or outputs do not match its registered component.");
      }
    }
  }
  return chapter;
}

