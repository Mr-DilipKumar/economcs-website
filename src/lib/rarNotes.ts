import { createExtractorFromData } from 'node-unrar-js/esm/index.esm.js';
import { unpackWebpageArchive } from './webpageSnapshot.ts';

const MAX_ARCHIVE = 25 * 1024 * 1024;
const MAX_CONTENT = 40 * 1024 * 1024;
const mime: Record<string, string> = {
  '.html': 'text/html', '.htm': 'text/html', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
};

function base64(bytes: Uint8Array) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 8192) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return btoa(binary);
}

function resourceUrl(path: string) {
  return 'https://archive.invalid/' + path.replace(/\\/g, '/').split('/').map(encodeURIComponent).join('/');
}

export async function unpackRarWebpage(data: ArrayBuffer, wasmBinary: ArrayBuffer) {
  if (!data.byteLength || data.byteLength > MAX_ARCHIVE) throw Error('Choose a RAR archive under 25 MB.');
  const extractor = await createExtractorFromData({ data, wasmBinary });
  const headers = [...extractor.getFileList().fileHeaders].filter(header => !header.flags.directory);
  if (headers.some(header => header.flags.encrypted)) throw Error('Password-protected RAR files are not supported.');
  const candidates = headers.filter(header => /\.html?$/i.test(header.name));
  if (!candidates.length) throw Error('This RAR contains no saved HTML page.');
  const root = candidates.sort((a, b) => b.unpSize - a.unpSize)[0];
  const rootPath = root.name.replace(/\\/g, '/');
  const rootFolder = rootPath.slice(0, rootPath.lastIndexOf('/'));
  // Some browser exports place both the page and its "_files" folder inside that folder.
  // The page's relative links still expect it to sit beside the folder.
  const rootLocation = /_files$/i.test(rootFolder.split('/').at(-1) ?? '')
    ? resourceUrl(rootPath.slice(rootPath.lastIndexOf('/') + 1)) : resourceUrl(root.name);
  const wanted = headers.filter(header => {
    const extension = /\.[^.\/\\]+$/.exec(header.name)?.[0].toLowerCase();
    return header.name === root.name || (extension && mime[extension] && extension !== '.html' && extension !== '.htm');
  });
  if (wanted.reduce((size, header) => size + header.unpSize, 0) > MAX_CONTENT)
    throw Error('The saved page is too large to import (40 MB limit).');
  const files = [...extractor.extract({ files: wanted.map(header => header.name) }).files];
  const parts = files.filter(file => file.extraction).map(file => {
    const name = file.fileHeader.name;
    const extension = /\.[^.\/\\]+$/.exec(name)?.[0].toLowerCase() ?? '';
    const type = name === root.name ? 'text/html' : mime[extension];
    return `Content-Type: ${type}${type.startsWith('text/') ? '; charset=utf-8' : ''}\r\n` +
      `Content-Location: ${name === root.name ? rootLocation : resourceUrl(name)}\r\nContent-Transfer-Encoding: base64\r\n\r\n` +
      base64(file.extraction!);
  });
  const boundary = 'econprep-rar-page';
  const raw = `MIME-Version: 1.0\r\nContent-Type: multipart/related; boundary="${boundary}"; type="text/html"\r\n\r\n` +
    parts.map(part => `--${boundary}\r\n${part}\r\n`).join('') + `--${boundary}--\r\n`;
  const page = unpackWebpageArchive(raw);
  return { html: page.html, archived: true as const };
}
