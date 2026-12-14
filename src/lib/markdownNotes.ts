import { unified } from "unified";
import remarkParse from "remark-parse";
import type { Heading, PhrasingContent } from "mdast";
import type { JsonNoteSection, JsonNoteRecord } from "@/types/jsonNote";

const parser = unified().use(remarkParse);
export const isMarkdownFile = (name: string) => /\.(md|markdown)$/i.test(name);
export const markdownSchema = "Markdown document";

function plainText(node: Heading | PhrasingContent): string {
  if ("value" in node) return node.value;
  if (node.type === "image" || node.type === "imageReference") return node.alt ?? "";
  if ("children" in node) return node.children.map(plainText).join("");
  return "";
}

export function markdownSections(source: string, filename: string) {
  const text = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  if (!text.trim()) throw new Error("This Markdown file is empty.");
  const tree = parser.parse(text);
  const first = tree.children[0];
  const titleHeading = first?.type === "heading" && first.depth === 1 ? first : undefined;
  const title = (titleHeading && plainText(titleHeading)) || filename.replace(/\.(md|markdown)$/i, "").replace(/[_-]+/g, " ") || "Markdown note";
  const headings = tree.children.filter(node => node.type === "heading" && node !== titleHeading);
  const level = headings.reduce((min, node) => node.type === "heading" ? Math.min(min, node.depth) : min, 7);
  const definitions = tree.children.filter(node => node.type === "definition")
    .map(node => text.slice(node.position!.start.offset, node.position!.end.offset)).join("\n");
  const sections: JsonNoteSection[] = [];
  let start = titleHeading?.position?.end.offset ?? 0;
  let heading = "Overview";
  function add(end: number, keepEmpty: boolean) {
    const body = text.slice(start, end).trim();
    if (!body && !keepEmpty) return;
    sections.push({id:"md-section-"+(sections.length+1), title:heading,
      blocks:[{type:"markdown",content:body ? body + (definitions ? "\n\n"+definitions : "") : "—"}]});
  }
  for (const node of headings) {
    if (node.type !== "heading" || node.depth !== level) continue;
    add(node.position!.start.offset!, heading !== "Overview");
    heading = plainText(node);
    start = node.position!.end.offset!;
  }
  add(text.length, sections.length === 0 || heading !== "Overview");
  return {title, sections};
}

export async function importMarkdown(source: string, filename: string): Promise<JsonNoteRecord> {
  const {title, sections} = markdownSections(source, filename);
  const bytes = new TextEncoder().encode(source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"));
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  const id = "md-"+Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2,"0")).join("");
  const now = new Date().toISOString();
  return {id,title,sections,sourceFileName:filename,detectedSchema:markdownSchema,
    unitId:"general",examScope:"all",folder:"Markdown notes",tags:[],pinned:false,starred:false,
    createdAt:now,updatedAt:now,lastOpenedAt:now,personalNotes:"",
    rawJson:JSON.stringify({id,title,sourceFileName:filename,detectedSchema:markdownSchema,markdown:source},null,2)};
}

