import { openDB, type DBSchema } from "idb";
import type { Chapter } from "./model";

interface Library extends DBSchema {
  chapters:{key:string;value:{document:Chapter;questionIds:string[]};indexes:{questions:string}};
  study:{key:[string,string];value:{chapter:string;key:string;value:string|boolean|number};indexes:{chapter:string}};
}
const openLibrary=()=>openDB<Library>("arthaprep_hybrid_chapters",1,{upgrade(database){
  const chapters=database.createObjectStore("chapters",{keyPath:"document.id"});
  chapters.createIndex("questions","questionIds",{unique:true,multiEntry:true});
  database.createObjectStore("study",{keyPath:["chapter","key"]}).createIndex("chapter","chapter");
}});
let connection:ReturnType<typeof openLibrary>|undefined;
function db(){return connection??=openLibrary().catch(error=>{connection=undefined;throw error})}
export async function listChapters(){return (await (await db()).getAll("chapters")).map(row=>row.document)}
export async function importChapter(document:Chapter){
  const database=await db();
  const tx=database.transaction("chapters","readwrite");
  const previous=await tx.store.get(document.id);
  if(previous){
    await tx.done;
    if(JSON.stringify(previous.document)!==JSON.stringify(document))throw new Error("Another version of this chapter already uses ID "+document.id+". Your saved chapter was preserved.");
    return false;
  }
  const questionIds=document.sections.flatMap(s=>s.blocks.flatMap(b=>b.type==="quiz"?b.questions.map(q=>q.id):[]));
  try{await Promise.all([tx.store.add({document,questionIds}),tx.done])}
  catch(e){if(e instanceof DOMException && e.name==="ConstraintError")throw new Error("A question ID already belongs to another chapter.");throw e}
  return true;
}
export type StudyValue = string|boolean|number;
export type Revision = Record<string,StudyValue>;
export async function loadRevision(chapter:string):Promise<Revision>{
  return Object.fromEntries((await (await db()).getAllFromIndex("study","chapter",chapter)).map(r=>[r.key,r.value]));
}
export async function saveRevision(chapter:string,changes:Revision){
  const tx=(await db()).transaction("study","readwrite");
  await Promise.all([...Object.entries(changes).map(([key,value])=>tx.store.put({chapter,key,value})),tx.done]);
}

