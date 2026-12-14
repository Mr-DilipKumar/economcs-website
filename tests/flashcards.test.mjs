import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseFlashcardImport, mergeFlashcards, restoreFlashcards, DECK_SUBJECTS } from "../src/lib/flashcards.ts";

const read = name => JSON.parse(fs.readFileSync(new URL(`../src/data/flashcards/${name}.json`, import.meta.url), "utf8").replace(/^\uFEFF/, ""));
const topics = read("syllabus"), seeds = read("seeds");

test("third edition has all 87 topic codes and at least two usable cards per topic", () => {
  assert.equal(DECK_SUBJECTS.length, 7);
  const sizes = [12, 16, 13, 16, 16, 6, 8];
  const expected = sizes.flatMap((n, s) => Array.from({length:n}, (_, t) => `${s+1}.${t+1}`));
  assert.deepEqual(topics.map(t=>t.code), expected);
  assert.equal(new Set(seeds.map(c=>c.id)).size, seeds.length);
  for (const t of topics) assert.ok(seeds.filter(c=>c.topicCode===t.code).length >= 2, t.code);
  assert.equal(parseFlashcardImport(JSON.stringify(seeds), "json", topics).length, 174);
  assert.match(topics.find(t=>t.code==="1.12").title, /Coase/);
  assert.match(topics.find(t=>t.code==="6.2").title, /Club/);
  assert.match(topics.find(t=>t.code==="4.6").title, /Homogeneous/);
});

test("JSON accepts export envelopes, aliases and selected destination while preserving math", () => {
  const input = {flashcards:[{question:"Define $x$", answer:"$x^2$"}]};
  assert.deepEqual(parseFlashcardImport(JSON.stringify(input), "json", topics, "4.3"), [{topicCode:"4.3",front:"Define $x$",back:"$x^2$"}]);
  const named = [{topic:"Microeconomics",front:"Q",back:"A"}];
  assert.throws(()=>parseFlashcardImport(JSON.stringify(named),"json",topics), /unknown topic/);
});

test("CSV supports BOM, CRLF, escaped quotes, multiline answers and blank destination columns", () => {
  const csv = '\uFEFFtopicCode,front,back\r\n1.1,"What is \"\"utility\"\"?","Benefit, satisfaction\r\nfrom consumption"\r\n,Next,Answer\r\n';
  assert.deepEqual(parseFlashcardImport(csv,"csv",topics,"1.2"), [
    {topicCode:"1.1",front:'What is "utility"?',back:"Benefit, satisfaction\r\nfrom consumption"},
    {topicCode:"1.2",front:"Next",back:"Answer"},
  ]);
});

test("invalid imports fail atomically with useful card or CSV row errors", () => {
  for (const input of ["null", "{}", "[]", "broken", '[{"front":"Q","back":""}]']) assert.throws(()=>parseFlashcardImport(input,"json",topics));
  assert.throws(()=>parseFlashcardImport('[{"topicCode":"1.1","front":"Q","back":"A"},{"topicCode":"99.1","front":"Q","back":"A"}]',"json",topics),/Card 2.*unknown topic/);
  assert.throws(()=>parseFlashcardImport('[{"topicCode":1.1,"front":"Q","back":"A"}]',"json",topics),/must be text/);
  assert.throws(()=>parseFlashcardImport('front,back\nQ,A,extra',"csv",topics,"1.1"),/row 2/);
  assert.throws(()=>parseFlashcardImport('front,back\n"Q,A',"csv",topics,"1.1"),/unclosed/);
  assert.throws(()=>parseFlashcardImport('front,front,back\nQ,Q,A',"csv",topics,"1.1"),/unique/);
  assert.throws(()=>parseFlashcardImport('x'.repeat(2*1024*1024+1),"json",topics),/2 MB/);
});

test("merging skips existing and in-file duplicates, keeps topic distinctions and persists stable IDs", () => {
  const c = {topicCode:"1.1",front:"Q",back:"A"};
  let id = 0;
  const original = [{...c,id:"seed-1.1-1"}];
  const result = mergeFlashcards(original,[c,{...c,topicCode:"1.2"},{...c,topicCode:"1.2"}],()=>String(++id));
  assert.equal(result.skipped,2);
  assert.equal(original.length,1);
  assert.deepEqual(result.added,[{...c,topicCode:"1.2",id:"import-1"}]);
  assert.deepEqual(restoreFlashcards(JSON.stringify({version:1,cards:result.added}),topics),result.added);
  assert.throws(()=>restoreFlashcards(JSON.stringify({version:1,cards:original}),topics),/identifiers/);
  assert.throws(()=>restoreFlashcards(JSON.stringify({version:2,cards:result.added}),topics),/supported/);
});
