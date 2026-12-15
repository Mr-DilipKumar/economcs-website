import type { PDFDocumentProxy } from "pdfjs-dist";
import type { PdfOutlineNode } from "@/types/pdfNote";

export type PdfJsModule = typeof import("pdfjs-dist");

let cachedPdfJs: PdfJsModule | null = null;

export async function getPdfJs(): Promise<PdfJsModule> {
  if (typeof window === "undefined") {
    throw new Error("PDF.js can only execute in the browser");
  }
  if (cachedPdfJs) return cachedPdfJs;

  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/pdf.worker.min.mjs`;
  cachedPdfJs = pdfjs;
  return pdfjs;
}

export async function openPdfDocument(
  buffer: ArrayBuffer
): Promise<PDFDocumentProxy> {
  const pdfjs = await getPdfJs();
  // Always slice/copy bytes so transferring to Web Worker never detaches caller's ArrayBuffer
  const data = new Uint8Array(buffer.slice(0));
  const loadingTask = pdfjs.getDocument({
    data,
    cMapUrl: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/pdfjs/cmaps/`,
    cMapPacked: true,
    standardFontDataUrl: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/pdfjs/standard_fonts/`,
    wasmUrl: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/pdfjs/wasm/`,
    disableWorkerRendering: true,
  });
  return loadingTask.promise;
}

export async function destroyPdfDocument(
  doc: PDFDocumentProxy | null | undefined
): Promise<void> {
  if (!doc) return;
  try {
    await doc.cleanup();
  } catch {
    // Ignore cleanup errors if already destroyed
  }
  try {
    await doc.loadingTask?.destroy?.();
  } catch {
    // Ignore destroy errors
  }
}

export async function renderPageThumbnailDataUrl(
  doc: PDFDocumentProxy,
  pageNumber = 1,
  targetWidth = 560
): Promise<string | undefined> {
  try {
    const page = await doc.getPage(pageNumber);
    const unscaled = page.getViewport({ scale: 1 });
    const renderWidth = Math.max(targetWidth, 480);
    const scale = renderWidth / Math.max(1, unscaled.width);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvas, viewport }).promise;
    // Prefer sharp WebP (crisp typography/equations at small byte size); fallback to high-quality JPEG
    const webp = canvas.toDataURL("image/webp", 0.9);
    const dataUrl = webp.startsWith("data:image/webp")
      ? webp
      : canvas.toDataURL("image/jpeg", 0.92);
    page.cleanup();
    return dataUrl;
  } catch {
    return undefined;
  }
}

export async function extractPdfAllPageTexts(
  doc: PDFDocumentProxy,
  onProgress?: (donePages: number, totalPages: number) => void
): Promise<string[]> {
  const total = doc.numPages;
  const pages: string[] = new Array(total).fill("");

  for (let p = 1; p <= total; p++) {
    try {
      const page = await doc.getPage(p);
      const content = await page.getTextContent();
      const text = content.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      pages[p - 1] = text;
      page.cleanup();
    } catch {
      pages[p - 1] = "";
    }
    onProgress?.(p, total);
    // Yield periodically to keep main thread fluid on huge books
    if (p % 15 === 0) {
      await new Promise((r) => setTimeout(r, 0));
    }
  }
  return pages;
}

interface RawOutlineNode {
  title?: string;
  dest?: string | unknown[] | null;
  items?: RawOutlineNode[];
}

export async function resolvePdfOutline(
  doc: PDFDocumentProxy
): Promise<PdfOutlineNode[]> {
  try {
    const raw = (await doc.getOutline()) as RawOutlineNode[] | null;
    if (!raw || raw.length === 0) return [];

    const walk = async (nodes: RawOutlineNode[]): Promise<PdfOutlineNode[]> => {
      const out: PdfOutlineNode[] = [];
      for (const n of nodes) {
        let pageNumber: number | null = null;
        try {
          let destArray: unknown[] | null = null;
          if (typeof n.dest === "string") {
            destArray = (await doc.getDestination(n.dest)) as unknown[] | null;
          } else if (Array.isArray(n.dest)) {
            destArray = n.dest;
          }
          if (destArray && destArray.length > 0 && destArray[0]) {
            const idx = await doc.getPageIndex(
              destArray[0] as Parameters<PDFDocumentProxy["getPageIndex"]>[0]
            );
            if (typeof idx === "number" && idx >= 0) {
              pageNumber = idx + 1;
            }
          }
        } catch {
          pageNumber = null;
        }
        const children = n.items && n.items.length > 0 ? await walk(n.items) : [];
        out.push({
          title: (n.title ?? "").trim() || "Untitled Section",
          pageNumber,
          items: children,
        });
      }
      return out;
    };

    return await walk(raw);
  } catch {
    return [];
  }
}
