import { defaultTreeAdapter as tree, parse, serialize } from 'parse5';
import type { DefaultTreeAdapterTypes } from 'parse5';

type Element = DefaultTreeAdapterTypes.Element;
type Parent = DefaultTreeAdapterTypes.ParentNode;

function* elements(root: Parent, includeTemplates = false): Generator<Element> {
  for (const child of [...root.childNodes]) {
    if (!tree.isElementNode(child)) continue;
    yield child;
    yield* elements(child, includeTemplates);
    if (includeTemplates && child.tagName === 'template') {
      yield* elements((child as DefaultTreeAdapterTypes.Template).content, true);
    }
  }
}

const attribute = (node: Element, name: string) => node.attrs.find(attr => attr.name === name);

export function packagedNotesJson(html: string) {
  for (const node of elements(parse(html, { scriptingEnabled: false }))) {
    if (node.tagName !== 'script' || attribute(node, 'id')?.value !== 'study-notes-data' ||
        attribute(node, 'type')?.value !== 'application/json') continue;
    const json = node.childNodes.map(child => tree.isTextNode(child) ? child.value : '').join('');
    if (json.trim()) return json;
  }
}

function resolve(value: string, base?: string) {
  try { return new URL(value, base).href; } catch { return undefined; }
}

function webUrl(value?: string) {
  try {
    const url = new URL(value ?? '');
    if (/^https?:$/.test(url.protocol) && !url.username && !url.password) return url.href;
  } catch { /* The archive can describe a locally saved page. */ }
}

function assetBase(page: Parent, sourceUrl?: string) {
  for (const node of elements(page)) {
    const href = node.tagName === 'base' && attribute(node, 'href')?.value;
    if (href) return webUrl(resolve(href, sourceUrl)) ?? webUrl(sourceUrl);
  }
  return webUrl(sourceUrl);
}

export function webpageTitle(html: string) {
  const page = parse(html, { scriptingEnabled: false });
  const text = (parent: Parent): string => parent.childNodes.map(node =>
    tree.isTextNode(node) ? node.value : tree.isElementNode(node) ? text(node) : '').join('');
  let heading = '';
  for (const node of elements(page)) {
    if (node.tagName === 'title' && node.namespaceURI === 'http://www.w3.org/1999/xhtml') {
      const title = text(node).trim();
      if (title) return title;
    }
    if (!heading && node.tagName === 'h1') heading = text(node).trim();
  }
  return heading;
}

export function webpageFrameDocument(html: string, sourceUrl?: string, archived = false) {
  const page = parse(html, { scriptingEnabled: false });
  const base = assetBase(page, sourceUrl);
  let head: Element | undefined;
  for (const node of elements(page, true)) {
    const httpEquiv = attribute(node, 'http-equiv')?.value.trim().toLowerCase();
    if (node.tagName === 'head') head ??= node;
    if (node.tagName === 'base' || node.tagName === 'script' ||
        (node.tagName === 'meta' && (httpEquiv || attribute(node, 'charset'))) ||
        (node.tagName === 'link' && /\b(?:preconnect|dns-prefetch|prefetch|prerender|modulepreload)\b/i.test(attribute(node, 'rel')?.value ?? ''))) {
      tree.detachNode(node);
    }
  }
  if (head) {
    const remote = archived ? '' : ' http: https:';
    const policy = ["default-src 'none'", "form-action 'none'", "base-uri http: https:",
      `style-src 'unsafe-inline' data:${remote}`, `img-src data:${remote}`,
      `font-src data:${remote}`, `media-src data:${remote}`, `frame-src about:${remote}`];
    const policyNode = tree.createElement('meta', head.namespaceURI, [
      { name: 'http-equiv', value: 'Content-Security-Policy' }, { name: 'content', value: policy.join('; ') },
    ]);
    const first = head.childNodes[0];
    if (first) tree.insertBefore(head, policyNode, first);
    else tree.appendChild(head, policyNode);
    if (base) {
      const baseNode = tree.createElement('base', head.namespaceURI, [{ name: 'href', value: base }]);
      if (first) tree.insertBefore(head, baseNode, first);
      else tree.appendChild(head, baseNode);
    }
  }
  return serialize(page, { scriptingEnabled: false });
}

type Part = { headers: Map<string, string>; body: string };

function splitPart(raw: string): Part {
  const separator = /\r?\n\r?\n/.exec(raw);
  if (!separator) throw Error('This webpage archive has invalid MIME headers.');
  const headers = new Map<string, string>();
  for (const line of raw.slice(0, separator.index).replace(/\r?\n[\t ]+/g, ' ').split(/\r?\n/)) {
    const colon = line.indexOf(':');
    if (colon > 0) headers.set(line.slice(0, colon).toLowerCase(), line.slice(colon + 1).trim());
  }
  return { headers, body: raw.slice(separator.index + separator[0].length) };
}

function mimeParameter(header: string, name: string) {
  const match = new RegExp(`;\\s*${name}\\s*=\\s*(?:"([^"]*)"|([^;\\s]+))`, 'i').exec(header);
  return match?.[1] ?? match?.[2];
}

const contentType = (part: Part) => part.headers.get('content-type') ?? '';
const mediaType = (part: Part) => contentType(part).split(';')[0].trim().toLowerCase();
const isHTML = (part: Part) => ['text/html', 'application/xhtml+xml'].includes(mediaType(part));

function partBytes(part: Part) {
  const encoding = part.headers.get('content-transfer-encoding')?.toLowerCase();
  if (encoding === 'base64') return Uint8Array.from(atob(part.body), char => char.charCodeAt(0));
  if (encoding === 'quoted-printable') {
    const binary = part.body.replace(/=\r?\n/g, '').replace(/=([\da-f]{2})/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)));
    return Uint8Array.from(binary, char => char.charCodeAt(0));
  }
  return new TextEncoder().encode(part.body);
}

function partText(part: Part) {
  if (!/^(?:base64|quoted-printable)$/i.test(part.headers.get('content-transfer-encoding') ?? '')) return part.body;
  const bytes = partBytes(part);
  const prefix = new TextDecoder('windows-1252').decode(bytes.subarray(0, 1024));
  const charset = mimeParameter(contentType(part), 'charset') ??
    (isHTML(part) ? /<meta\s+[^>]*?\bcharset\s*=\s*["']?([^\s"'/>;]+)/i.exec(prefix)?.[1]
      : /^@charset\s+"([^"]+)";/i.exec(prefix)?.[1]);
  return new TextDecoder(charset ?? 'utf-8').decode(bytes);
}

function base64(bytes: Uint8Array) {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  }
  return btoa(binary);
}

// Chromium saves URL references in both CSS declarations and @import rules.
function replaceCssUrls(css: string, substitute: (url: string) => string | undefined) {
  return css.replace(/\/\*[\s\S]*?\*\/|(?:url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)|@import\s+(?:"([^"]*)"|'([^']*)'))|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/gi,
    (match, double?: string, single?: string, bare?: string, importDouble?: string, importSingle?: string) => {
      const url = double ?? single ?? bare ?? importDouble ?? importSingle;
      const replacement = url === undefined ? undefined : substitute(url);
      if (!replacement) return match;
      const quoted = `url("${replacement.replace(/["\\]/g, '\\$&')}")`;
      return importDouble !== undefined || importSingle !== undefined ? `@import ${quoted}` : quoted;
    });
}

export function unpackWebpageArchive(raw: string) {
  const message = splitPart(raw);
  const type = contentType(message);
  const boundary = mimeParameter(type, 'boundary');
  if (!boundary) {
    throw Error('Choose an MHTML webpage archive saved by your browser.');
  }
  const escaped = boundary.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const blocks = message.body.split(new RegExp(`(?:^|\\r?\\n)--${escaped}(--)?[\\t ]*(?:\\r?\\n|$)`));
  const parts: Part[] = [];
  for (let i = 1; i + 2 < blocks.length && blocks[i] !== '--'; i += 2) {
    parts.push(splitPart(blocks[i + 1]));
  }
  const start = mimeParameter(type, 'start');
  const root = (start && parts.find(part => part.headers.get('content-id') === start)) || parts.find(isHTML);
  if (!root || !isHTML(root)) throw Error('This archive contains no HTML webpage.');

  const location = message.headers.get('snapshot-content-location') ?? message.headers.get('content-location');
  const rootUrl = resolve(root.headers.get('content-location') ?? '', location) ?? location;
  const sourceUrl = webUrl(rootUrl);
  const assets = new Map<string, Part>();
  for (const part of parts) {
    const location = part.headers.get('content-location');
    const url = location && resolve(location, rootUrl);
    if (url) assets.set(url, part);
    const id = part.headers.get('content-id')?.replace(/^<|>$/g, '');
    if (id) assets.set(`cid:${id}`, part);
  }

  const encoding = new Map<Part, string>();
  const activeCss = new Set<Part>();
  const activeFrames = new Set<Part>();
  function substitute(value: string, from: string | undefined): string | undefined {
    if (/^(?:data:|#)/i.test(value)) return undefined;
    const resolved = resolve(value, from);
    if (!resolved) return undefined;
    const hashIndex = resolved.indexOf('#');
    const url = hashIndex < 0 ? resolved : resolved.slice(0, hashIndex);
    const part = assets.get(url);
    if (!part || activeCss.has(part)) return undefined;
    const mime = mediaType(part);
    if (!/^(?:image\/|audio\/|video\/|font\/|application\/(?:font-|x-font-|vnd\.ms-fontobject|octet-stream)|text\/css$)/.test(mime) || !/^[\w.+-]+\/[\w.+-]+$/.test(mime)) return undefined;
    let data = encoding.get(part);
    if (!data) {
      if (mime === 'text/css') {
        if (activeCss.size >= 16) return undefined;
        activeCss.add(part);
        const css = replaceCssUrls(partText(part), resource => substitute(resource, /^cid:/.test(url) ? from : url));
        activeCss.delete(part);
        data = `data:text/css;charset=utf-8;base64,${base64(new TextEncoder().encode(css))}`;
      } else {
        const payload = part.headers.get('content-transfer-encoding')?.toLowerCase() === 'base64'
          ? part.body.replace(/\s+/g, '') : base64(partBytes(part));
        data = `data:${mime};base64,${payload}`;
      }
      encoding.set(part, data);
    }
    return data + (hashIndex < 0 ? '' : resolved.slice(hashIndex));
  }

  function rewritePage(part: Part, location?: string): string {
    const page = parse(partText(part), { scriptingEnabled: false });
    const base = assetBase(page, location) ?? location;
    activeFrames.add(part);
    for (const node of elements(page, true)) {
      const src = attribute(node, 'src');
      if (node.tagName === 'iframe' && src && activeFrames.size < 8) {
        const url = resolve(src.value, base);
        const frame = url && assets.get(url);
        if (frame && isHTML(frame) && !activeFrames.has(frame)) {
          const html = rewritePage(frame, resolve(frame.headers.get('content-location') ?? '', base));
          node.attrs = node.attrs.filter(attr => !['src', 'srcdoc'].includes(attr.name));
          node.attrs.push({ name: 'srcdoc', value: html });
        }
      }
      for (const attr of node.attrs) {
        if (attr.name === 'style') {
          attr.value = replaceCssUrls(attr.value, resource => substitute(resource, base));
        } else if (attr.name === 'srcset' || attr.name === 'imagesrcset') {
          attr.value = attr.value.replace(/(^|,)(\s*)([^\s,]+(?:,[^\s,]+)*)([^,]*)/g,
            (match, delimiter: string, gap: string, url: string, descriptor: string) => {
              const asset = substitute(url, base);
              return asset ? delimiter + gap + asset + descriptor : match;
            });
        } else if (['src', 'poster', 'background', 'href'].includes(attr.name) && !['a', 'area', 'base'].includes(node.tagName)) {
          const asset = substitute(attr.value, base);
          if (asset) {
            attr.value = asset;
            node.attrs = node.attrs.filter(item => !['integrity', 'crossorigin'].includes(item.name));
          }
        }
      }
      if (node.tagName === 'style') {
        for (const child of node.childNodes) {
          if (tree.isTextNode(child)) child.value = replaceCssUrls(child.value, resource => substitute(resource, base));
        }
      }
    }
    activeFrames.delete(part);
    return serialize(page, { scriptingEnabled: false });
  }
  return { html: rewritePage(root, rootUrl), sourceUrl };
}
