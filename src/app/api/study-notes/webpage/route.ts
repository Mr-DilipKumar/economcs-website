import { lookup } from 'node:dns/promises';
import http from 'node:http';
import https from 'node:https';
import { BlockList, isIP } from 'node:net';
import { pipeline } from 'node:stream/promises';
import { createBrotliDecompress, createGunzip, createInflate } from 'node:zlib';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const MAX_BYTES = 7 * 1024 * 1024;
const REDIRECTS = new Set([301, 302, 303, 307, 308]);
const blocked = new BlockList();
for (const [address, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
  ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
  ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24],
  ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
] as const) blocked.addSubnet(address, prefix, 'ipv4');
for (const [address, prefix] of [
  ['2001::', 23], ['2001:db8::', 32], ['2002::', 16], ['3fff::', 20],
] as const) blocked.addSubnet(address, prefix, 'ipv6');
const globalIPv6 = new BlockList();
globalIPv6.addSubnet('2000::', 3, 'ipv6');

function publicAddress(address: string) {
  const family = isIP(address);
  if (family === 4) return !blocked.check(address, 'ipv4');
  return family === 6 && globalIPv6.check(address, 'ipv6') && !blocked.check(address, 'ipv6');
}

async function readHtml(response: http.IncomingMessage) {
  const type = String(response.headers['content-type'] ?? '');
  if (!/^(text\/html|application\/xhtml\+xml)\s*(;|$)/i.test(type)) {
    throw Error('This URL did not return an HTML webpage.');
  }
  const encoding = response.headers['content-encoding']?.trim().toLowerCase() ?? 'identity';
  const decompress = { gzip: createGunzip, br: createBrotliDecompress, deflate: createInflate };
  const chunks: Buffer[] = [];
  let length = 0;
  async function collect(stream: AsyncIterable<Buffer>) {
    for await (const chunk of stream) {
      length += chunk.length;
      if (length > MAX_BYTES) throw Error('Webpage exceeds the 7 MB fetch limit.');
      chunks.push(chunk);
    }
  }
  if (encoding === 'identity') await collect(response);
  else if (encoding === 'gzip' || encoding === 'br' || encoding === 'deflate') {
    await pipeline(response, decompress[encoding](), collect);
  } else throw Error('This webpage uses unsupported compression.');

  const body = Buffer.concat(chunks);
  const declared = /charset\s*=\s*["']?([^;\s"']+)/i.exec(type)?.[1];
  const meta = /<meta\s+[^>]*?\bcharset\s*=\s*["']?([^\s"'/>;]+)/i.exec(body.subarray(0, 1024).toString('latin1'))?.[1];
  let charset = declared ?? meta ?? 'utf-8';
  if (body[0] === 0xef && body[1] === 0xbb && body[2] === 0xbf) charset = 'utf-8';
  if (body[0] === 0xff && body[1] === 0xfe) charset = 'utf-16le';
  if (body[0] === 0xfe && body[1] === 0xff) charset = 'utf-16be';
  try { return new TextDecoder(charset).decode(body); }
  catch { throw Error('This webpage uses an unsupported text encoding.'); }
}

async function fetchPage(input: string): Promise<{ html: string; url: string }> {
  let url: URL;
  try { url = new URL(input); } catch { throw Error('Enter a valid webpage URL.'); }
  for (let hop = 0; hop < 5; hop++) {
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
        (url.port && !['80', '443'].includes(url.port))) throw Error('Use a public HTTP or HTTPS webpage URL.');
    const host = url.hostname.replace(/^\[|\]$/g, '');
    const addresses = isIP(host) ? [{ address: host, family: isIP(host) }] : await lookup(host, { all: true }).catch(() => {
      throw Error('Could not resolve that website.');
    });
    if (!addresses.length || addresses.some(item => !publicAddress(item.address))) throw Error('This address is not a public webpage.');
    const result = await new Promise<{ location: string } | { html: string }>((resolve, reject) => {
      const transport = url.protocol === 'https:' ? https : http;
      const req = transport.get(url, {
        agent: false,
        signal: AbortSignal.timeout(12000),
        headers: { 'User-Agent': 'StudyNotesWebpageImporter/1.0', Accept: 'text/html,application/xhtml+xml', 'Accept-Encoding': 'gzip, deflate, br' },
        lookup: (_hostname, options, callback) => {
          if (options.all) callback(null, addresses);
          else callback(null, addresses[0].address, addresses[0].family);
        },
      }, res => {
        const status = res.statusCode ?? 0;
        if (REDIRECTS.has(status) && res.headers.location) {
          res.destroy();
          resolve({ location: res.headers.location });
        } else if (status < 200 || status >= 300) {
          res.destroy();
          reject(Error(`Webpage returned HTTP ${status}.`));
        } else {
          readHtml(res).then(html => resolve({ html }), error => { res.destroy(); reject(error); });
        }
      });
      req.on('error', (error: NodeJS.ErrnoException) => {
        reject(Error(error.code === 'ABORT_ERR' ? 'The webpage took too long to respond.' : 'Could not connect to that website.'));
      });
    });
    if ('html' in result) return { html: result.html, url: url.href };
    try { url = new URL(result.location, url); }
    catch { throw Error('This webpage returned an invalid redirect.'); }
  }
  throw Error('The webpage redirected too many times.');
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const url = (body as { url?: unknown })?.url;
    if (typeof url !== 'string' || url.length > 2048) throw Error('Enter a valid webpage URL.');
    return NextResponse.json(await fetchPage(url));
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Could not import this webpage.' }, { status: 400 });
  }
}
