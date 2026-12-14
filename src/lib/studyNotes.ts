import {openDB} from 'idb';
import {packagedNotesJson, unpackWebpageArchive, webpageTitle} from './webpageSnapshot';

export type Question={id:string;number?:number;stem:string;options:string[];answer:number;explanation:string;origin:string};
export type Section={id:string;title:string;part?:string;body_html:string;body_text?:string;questions?:Question[]};
export type Webpage = { html: string; sourceUrl?: string; archived?: boolean };
export type Attachment = { name: string; type: string; base64: string };
export type Notes={schema_version:string;type:string;id:string;title:string;subject:string;unit:string;exams?:string[];sections:Section[];webpage?:Webpage;attachment?:Attachment;mock_test?:{title:string;scoring:{correct:number;incorrect:number;unattempted:number};questions:Question[]};references?:{title:string;chapters?:string}[]};
export type Progress={last?:string;done:string[];bookmarks:string[];difficult:string[];notes:Record<string,string>;answers:Record<string,number>;history:{date:string;id:string;score:number;total:number}[];favorite?:boolean;name?:string;studied?:string};
export const emptyProgress=():Progress=>({done:[],bookmarks:[],difficult:[],notes:{},answers:{},history:[]});
export function validateNotes(value:unknown):Notes{
  const d=value as Notes;
  const str=(x:unknown)=>typeof x==='string'&&x.trim().length>0;
  if(!d||d.type!=='economics-study-notes'||!str(d.schema_version)||!/^1\./.test(d.schema_version))throw Error('Expected economics-study-notes schema version 1.x.');
  if(![d.id,d.title,d.subject,d.unit].every(str)||!Array.isArray(d.sections)||!d.sections.length)throw Error('Chapter ID, title, subject, unit and sections are required.');
  const ids=new Set<string>();
  const unique=(id:string)=>{if(!str(id)||['__proto__','constructor','prototype'].includes(id)||ids.has(id))throw Error('Invalid or duplicate ID: '+id);ids.add(id)};
  const questions=(list:Question[])=>{if(!Array.isArray(list))throw Error('Questions must be an array.');for(const q of list){unique(q.id);if(!str(q.stem)||!Array.isArray(q.options)||q.options.length<2||!q.options.every(str)||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length||typeof q.explanation!=='string'||typeof q.origin!=='string')throw Error('Invalid question or zero-based answer: '+q.id)}};
  for(const s of d.sections){unique(s.id);if(!str(s.title)||typeof s.body_html!=='string'||(s.body_text!==undefined&&typeof s.body_text!=='string')||(s.part!==undefined&&typeof s.part!=='string'))throw Error('Invalid topic: '+s.id);questions(s.questions??[])}
  if(d.mock_test){if(!str(d.mock_test.title)||!d.mock_test.scoring||!['correct','incorrect','unattempted'].every(k=>Number.isFinite(d.mock_test!.scoring[k as keyof typeof d.mock_test.scoring])))throw Error('Mock test requires a title and finite scoring values.');questions(d.mock_test.questions)}
  if(d.exams!==undefined&&(!Array.isArray(d.exams)||!d.exams.every(str)))throw Error('Exams must be text labels.');
  if(d.references!==undefined&&(!Array.isArray(d.references)||!d.references.every(r=>r&&str(r.title)&&(r.chapters===undefined||typeof r.chapters==='string'))))throw Error('Invalid references.');
  if (d.attachment !== undefined && (!d.attachment || typeof d.attachment.name !== 'string' ||
      typeof d.attachment.type !== 'string' || typeof d.attachment.base64 !== 'string')) throw Error('Invalid attachment.');
  if(d.webpage!==undefined){
    if(!d.webpage||typeof d.webpage.html!=='string'||(d.webpage.sourceUrl!==undefined&&typeof d.webpage.sourceUrl!=='string')||(d.webpage.archived!==undefined&&typeof d.webpage.archived!=='boolean'))throw Error('Invalid saved webpage.');
    if(d.webpage.sourceUrl){let url:URL;try{url=new URL(d.webpage.sourceUrl)}catch{throw Error('Invalid saved webpage URL.')}if(!['http:','https:'].includes(url.protocol))throw Error('Invalid saved webpage URL.');}
  }
  return d;
}
async function fingerprint(text: string) {
  if (globalThis.crypto?.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  }
  // Local HTTP origins may lack Web Crypto. The store compares the actual documents too.
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(16);
}

function singleNote(id: string, title: string, subject: string): Notes {
  return {
    schema_version: '1.0', type: 'economics-study-notes', id, title, subject, unit: 'Imports',
    sections: [{ id: 'page', title, body_html: '' }],
  };
}

export async function webpageNotes(webpage: Webpage, filename?: string): Promise<Notes> {
  const { html, sourceUrl } = webpage;
  const title = webpageTitle(html) || filename || sourceUrl || 'Saved webpage';
  const id = 'web-' + (await fingerprint(sourceUrl || html)).slice(0, 24);
  return { ...singleNote(id, title, 'Webpages'), unit: 'Saved pages', webpage };
}

async function structuredNotes(raw: string, filename: string): Promise<Notes | undefined> {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data?.sections) || !data.sections.length) return undefined;
    const label = (value: unknown, fallback: string) =>
      typeof value === 'string' && value.trim() ? value : fallback;
    const sections = data.sections.map((section: Section | string, index: number) => {
      if (typeof section === 'string') {
        return { id: 'section-' + index, title: 'Section ' + (index + 1), body_html: '', body_text: section };
      }
      return {
        ...section, id: label(section.id, 'section-' + index), title: label(section.title, 'Section ' + (index + 1)),
      };
    });
    return validateNotes({
      ...data, type: 'economics-study-notes', schema_version: /^1\./.test(data.schema_version) ? data.schema_version : '1.0',
      id: label(data.id, '') || 'chapter-' + (await fingerprint(raw)).slice(0, 24),
      title: label(data.title, filename), subject: label(data.subject, 'Files'), unit: label(data.unit, 'Imports'), sections,
    });
  } catch {
    // The file can still be read as an ordinary page or text document.
    return undefined;
  }
}

async function textNotes(raw: string, name: string): Promise<Notes> {
  let title = name;
  let text = raw;
  if (/^\s*[\[{]/.test(raw)) {
    try {
      const data = JSON.parse(raw);
      if (typeof data.title === 'string' && data.title.trim()) title = data.title;
      text = JSON.stringify(data, null, 2);
    } catch { /* Preserve incomplete JSON as written. */ }
  }
  const id = 'text-' + (await fingerprint(text)).slice(0, 24);
  const note = singleNote(id, title, 'Files');
  note.sections[0].body_text = text;
  return note;
}

async function binaryNotes(file: File, type: string): Promise<Notes> {
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const url = String(reader.result);
      resolve(url.slice(url.indexOf(',') + 1));
    };
    reader.readAsDataURL(file);
  });
  const id = 'file-' + (await fingerprint(base64)).slice(0, 24);
  return { ...singleNote(id, file.name, 'Files'), attachment: { name: file.name, type, base64 } };
}

export async function readNoteFile(file: File): Promise<Notes> {
  const prefix = new Uint8Array(await file.slice(0, 4096).arrayBuffer());
  if (/\.rar$/i.test(file.name) || new TextDecoder().decode(prefix.subarray(0, 4)) === 'Rar!') {
    const response = await fetch('/unrar.wasm');
    if (!response.ok) throw Error('Could not load the RAR reader.');
    const { unpackRarWebpage } = await import('./rarNotes');
    const webpage = await unpackRarWebpage(await file.arrayBuffer(), await response.arrayBuffer());
    return webpageNotes(webpage, file.name.replace(/(?:_files)?\.rar$/i, ''));
  }
  const utf16 = prefix[0] === 255 && prefix[1] === 254 ? 'utf-16le'
    : prefix[0] === 254 && prefix[1] === 255 ? 'utf-16be' : undefined;
  const sample = new TextDecoder(utf16).decode(prefix);
  const html = /^\s*</.test(sample) || file.type === 'text/html' || /\.x?html?$/i.test(file.name);
  const archive = /^content-type:\s*multipart\/related/im.test(sample) || /\.m(?:ht|html)$/i.test(file.name);
  if (sample.startsWith('%PDF-')) return binaryNotes(file, 'application/pdf');
  if (!utf16 && (sample.includes('\0') || (!html && !archive && /^(image|video|audio)\//.test(file.type)))) {
    return binaryNotes(file, file.type || 'application/octet-stream');
  }
  const raw = utf16 ? new TextDecoder(utf16).decode(await file.arrayBuffer()) : await file.text();
  if (archive) {
    try {
      return await webpageNotes({ ...unpackWebpageArchive(raw), archived: true }, file.name);
    } catch { /* A renamed or incomplete archive can still contain readable HTML or text. */ }
  }
  if (/^\s*[\[{]/.test(raw)) {
    return await structuredNotes(raw, file.name) ?? textNotes(raw, file.name);
  }
  if (html || /^\s*</.test(raw)) {
    const json = packagedNotesJson(raw);
    const chapter = json && await structuredNotes(json, file.name);
    if (chapter) return chapter;
    if (json && !raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<head\b[^>]*>[\s\S]*?<\/head>|<[^>]*>/gi, '').trim()) {
      return textNotes(json, file.name);
    }
    return webpageNotes({ html: raw }, file.name);
  }
  return textNotes(raw, file.name);
}

export type Entry = { document: Notes; hash: string; progress: Progress; temporary?: boolean };
const temporary = new Map<string, Entry>();
const database = () => openDB('arthaprep_study_notes', 1, {
  upgrade(db) {
    db.createObjectStore('chapters', { keyPath: 'id' });
    db.createObjectStore('progress');
  },
});

export async function loadNotes(): Promise<Entry[]> {
  const db = await database().catch(error => {
    if (temporary.size) return undefined;
    throw error;
  });
  if (!db) return [...temporary.values()];
  const docs = await db.getAll('chapters');
  const saved = await Promise.all(docs.map(async row => ({
    document: row.document, hash: row.hash, progress: await db.get('progress', row.id) ?? emptyProgress(),
  })));
  return [...saved, ...temporary.values()];
}

function compatibleProgress(previous: Notes, next: Notes, progress: Progress) {
  const oldSections = new Map(previous.sections.map(section => [section.id, section]));
  progress.done = progress.done.filter(id =>
    JSON.stringify(oldSections.get(id)) === JSON.stringify(next.sections.find(section => section.id === id)));
  const questions = (note: Notes) => [
    ...note.sections.flatMap(section => section.questions ?? []), ...(note.mock_test?.questions ?? []),
  ];
  const before = new Map(questions(previous).map(question => [question.id, question]));
  const after = new Map(questions(next).map(question => [question.id, question]));
  progress.answers = Object.fromEntries(Object.entries(progress.answers).filter(([id]) =>
    JSON.stringify(before.get(id)) === JSON.stringify(after.get(id))));
  return progress;
}

async function storeNote(note: Notes, replace: boolean): Promise<Entry> {
  const hash = await fingerprint(JSON.stringify(note));
  const db = await database();
  const tx = db.transaction(['chapters', 'progress'], 'readwrite');
  const chapters = tx.objectStore('chapters');
  const progressStore = tx.objectStore('progress');
  let document = note;
  let old = await chapters.get(document.id);
  // Keep earlier versions. Repeating the same import opens the matching saved copy.
  let copy = 1;
  while (old && !replace) {
    if (JSON.stringify(old.document) === JSON.stringify(document)) {
      const progress = await progressStore.get(document.id) ?? emptyProgress();
      await tx.done;
      return { document: old.document, hash: old.hash, progress };
    }
    document = { ...note, id: note.id + '-' + hash.slice(0, 12) + (copy === 1 ? '' : '-' + copy) };
    copy++;
    old = await chapters.get(document.id);
  }
  const progress = old
    ? compatibleProgress(old.document, document, await progressStore.get(document.id) ?? emptyProgress())
    : emptyProgress();
  if (old) await progressStore.put(progress, document.id);
  await Promise.all([chapters.put({ id: document.id, document, hash }), tx.done]);
  return { document, hash, progress };
}

export async function putNotes(document: Notes, replace = false): Promise<Entry> {
  try {
    return await storeNote(document, replace);
  } catch (error) {
    if (replace) throw error;
    const id = 'temporary-' + Date.now() + '-' + temporary.size;
    const entry = { document: { ...document, id }, hash: '', progress: emptyProgress(), temporary: true };
    temporary.set(id, entry);
    return entry;
  }
}

export async function saveProgress(id: string, progress: Progress) {
  const entry = temporary.get(id);
  if (entry) { entry.progress = progress; return; }
  const db = await database();
  await db.put('progress', progress, id);
}

export async function deleteNotes(id: string) {
  if (temporary.delete(id)) return;
  const db = await database();
  const tx = db.transaction(['chapters', 'progress'], 'readwrite');
  await tx.objectStore('chapters').delete(id);
  await tx.objectStore('progress').delete(id);
  await tx.done;
}
export function exportFile(value:unknown,name:string){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name.replace(/[^a-z0-9._-]/gi,'_');a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
