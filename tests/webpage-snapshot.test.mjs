import assert from 'node:assert/strict';
import test from 'node:test';
import { parse } from 'parse5';
import { unpackWebpageArchive, webpageFrameDocument, webpageTitle } from '../src/lib/webpageSnapshot.ts';

function archive(parts) {
  return [
    'MIME-Version: 1.0\r\nSnapshot-Content-Location: https://school.example/article\r\nContent-Type: multipart/related;\r\n boundary="study-test"; type="text/html"\r\n\r\n',
    ...parts.map(part => '--study-test\r\n' + part + '\r\n'),
    '--study-test--\r\n',
  ].join('');
}

test('a browser archive preserves rendered text, linked styles, images and child frames', () => {
  const { html, sourceUrl } = unpackWebpageArchive(archive([
    'Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n' +
      '<!doctype html><title>Prix =E2=82=AC</title><link rel=3D"stylesheet" href=3D"assets/site.css">' +
      '<h1>Rendered page</h1><img src=3D"assets/plot.png" srcset=3D"assets/plot.png 1x, assets/plot.png 2x">' +
      '<iframe src=3D"cid:child@mhtml.blink"></iframe>',
    'Content-Type: text/css\r\nContent-Location: https://school.example/assets/site.css\r\n\r\nh1{color:navy;background:url(plot.png)}',
    'Content-Type: image/png\r\nContent-Location: https://school.example/assets/plot.png\r\nContent-Transfer-Encoding: base64\r\n\r\nYQ==',
    'Content-Type: text/html\r\nContent-ID: <child@mhtml.blink>\r\n\r\n<p>Saved child frame</p>',
  ]));
  assert.equal(sourceUrl, 'https://school.example/article');
  assert.equal(webpageTitle(html), 'Prix €');
  const stylesheet = /data:text\/css;charset=utf-8;base64,([A-Za-z0-9+/=]+)/.exec(html)?.[1];
  assert.ok(stylesheet);
  assert.equal(Buffer.from(stylesheet, 'base64').toString(), 'h1{color:navy;background:url("data:image/png;base64,YQ==")}');
  assert.match(html, /src="data:image\/png;base64,YQ=="/);
  assert.match(html, /srcset="data:image\/png;base64,YQ== 1x, data:image\/png;base64,YQ== 2x"/);
  assert.match(html, /srcdoc="[^"]*Saved child frame/);
});

test('previews retain the source document mode and resolve its relative base URL', () => {
  const source = '<meta http-equiv="Refresh" content="0; URL=/away"><base href="../assets/">' +
    '<script>throw Error("imported script")</script><link rel="stylesheet" href="theme.css">' +
    '<noscript><h1>Study notes from HTML</h1></noscript>';
  const preview = webpageFrameDocument(source, 'https://school.example/notes/one/');
  assert.equal(parse(preview).mode, 'quirks');
  assert.match(preview, /<base href="https:\/\/school.example\/notes\/assets\/">/);
  assert.match(preview, /<h1>Study notes from HTML<\/h1>/);
  assert.match(preview, /href="theme.css"/);
  assert.doesNotMatch(preview, /<script|http-equiv="Refresh"/i);
  assert.equal(parse(webpageFrameDocument('<!doctype html><p>Standard mode</p>')).mode, 'no-quirks');
});

test('Chromium archives use the charset recorded in the saved HTML', () => {
  const { html } = unpackWebpageArchive(archive([
    'Content-Type: text/html\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n' +
      '<meta http-equiv=3D"Content-Type" content=3D"text/html; charset=3Dwindows-1252"><title>Caf=E9</title>',
  ]));
  assert.equal(webpageTitle(html), 'Café');
});

test('archived previews only load bundled visual assets', () => {
  const preview = webpageFrameDocument('<h1>Offline</h1>', 'https://school.example/', true);
  assert.match(preview, /style-src 'unsafe-inline' data:; img-src data:; font-src data:; media-src data:; frame-src about:/);
});
