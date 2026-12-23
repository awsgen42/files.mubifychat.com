'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TOOLS } from '@/lib/tools';
import { LibraryIcon } from './LibraryIcon';

const summaries: Record<string, string> = {
  '/tools/qr': 'Turn links, text and Wi-Fi details into PNG or SVG codes.',
  '/tools/checksum': 'Calculate a file hash or compare it with a published checksum.',
  '/tools/image-compress': 'Resize photos in batches and convert between JPEG, PNG and WebP.',
  '/tools/video-frames': 'Save stills from a video as JPEG images at your chosen frame rate.',
  '/tools/split-file': 'Split large files into parts or reassemble a set of numbered pieces.',
  '/tools/stylish-name': 'Preview and copy different Unicode styles for your display name.',
  '/tools/instagram-data-download-viewer': 'Browse conversations from an Instagram export without unzipping it.',
};

export function ToolDirectory() {
  const [query, setQuery] = useState('');
  const terms = query.toLowerCase().trim().split(/\s+/);
  const visible = TOOLS.filter(tool => {
    const text = [tool.name, tool.blurb, summaries[tool.path], tool.path].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
  return (
    <section className="directory">
      <div className="directory-title">
        <div><h1>File tools</h1><p>Everything runs in your browser. Your files stay on this device.</p></div>
        <label className="tool-search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>
          </svg>
          <input type="search" placeholder="Search tools" aria-label="Search tools" value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <p className="sr-only" role="status">{visible.length} tools found</p>
      <ul className="tools-list">
        {visible.map(tool => (
          <li key={tool.path}>
            <Link className="tool-link" href={tool.path}>
              <LibraryIcon path={tool.path} />
              <h2>{tool.name}</h2>
              <p>{summaries[tool.path] || tool.blurb}</p>
            </Link>
          </li>
        ))}
      </ul>
      {!visible.length && <div className="no-tools">No matching tools. <button onClick={() => setQuery('')}>Clear search</button></div>}
    </section>
  );
}
