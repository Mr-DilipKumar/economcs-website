'use client';

import { useMemo } from 'react';
import type { Webpage } from '@/lib/studyNotes';
import { webpageFrameDocument } from '@/lib/webpageSnapshot';

export function WebpageFrame({ html, sourceUrl, archived, title }: Webpage & { title: string }) {
  const srcDoc = useMemo(() => webpageFrameDocument(html, sourceUrl, archived), [html, sourceUrl, archived]);

  return <div className="sn-webpage">
    <p className="sn-muted">{archived ? 'Browser snapshot with bundled assets.' : 'Saved HTML. Images and styles may load from the original site.'} Saved pages are read-only.</p>
    {sourceUrl && <p><a href={sourceUrl} target="_blank" rel="noopener noreferrer">Open original webpage ↗</a></p>}
    <iframe title={title} srcDoc={srcDoc} sandbox="" referrerPolicy="no-referrer" />
  </div>;
}
