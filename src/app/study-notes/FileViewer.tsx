'use client';

import { useEffect, useState } from 'react';
import type { Attachment } from '@/lib/studyNotes';

export function FileViewer({ file }: { file: Attachment }) {
  const [pdfUrl, setPdfUrl] = useState('');
  const [failed, setFailed] = useState(false);
  const isPdf = file.type === 'application/pdf';
  const media = /^(image|audio|video)\/[\w.+-]+$/.exec(file.type)?.[1];
  const data = 'data:application/octet-stream;base64,' + file.base64;
  const source = media ? 'data:' + file.type + ';base64,' + file.base64 : undefined;

  useEffect(() => {
    if (!isPdf) return;
    let active = true;
    let url: string | undefined;
    fetch(data).then(response => response.blob()).then(blob => {
      if (!active) return;
      url = URL.createObjectURL(blob.slice(0, blob.size, 'application/pdf'));
      setPdfUrl(url);
    }).catch(() => { if (active) setFailed(true); });
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [data, isPdf]);

  return <div className="sn-file-viewer">
    {pdfUrl && <iframe src={pdfUrl} title={file.name} />}
    {media === 'image' && <img src={source} alt={file.name} onError={() => setFailed(true)} />}
    {media === 'audio' && <audio controls src={source} onError={() => setFailed(true)} />}
    {media === 'video' && <video controls src={source} onError={() => setFailed(true)} />}
    {(failed || (!media && !isPdf)) && <p>Open this file in its usual app to view it.</p>}
    <a download={file.name} href={data}>Download {file.name}</a>
  </div>;
}
