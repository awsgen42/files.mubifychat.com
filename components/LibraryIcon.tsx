const shapes: Record<string, string> = {
  checksum: 'M10 3 6 21m12-18-4 18M4 9h17M3 15h17',
  qr: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zm11 0h3v3h4m0-3v.1M14 20v1h2m5 0h-1',
  'image-compress': 'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm-3 14 5-5 4 4 4-4 5 5m-6-9a1.2 1.2 0 1 0 .01 0',
  'video-frames': 'M4 4h16v16H4zM4 8h16M4 16h16M8 4v4m8-4v4M8 16v4m8-4v4m-5-9.5 2.5 1.5-2.5 1.5Z',
  'stylish-name': 'M3 19 10 4l7 15M6 13h8m2-6h5m-2.5-2.5v5M2 19h4m8 0h4',
  'instagram-data-download-viewer': 'M6 3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-6l-6 4v-4a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm1 6h10M7 13h6',
  'split-file': 'M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M12 2v3m0 4v6m0 4v3',
  email: 'M3 5h18v14H3Zm0 1 9 7 9-7',
  tools: 'M12 2 3 6v5c0 6 4 9 9 11 5-2 9-5 9-11V6ZM8 12l3 3 5-6',
};

export function LibraryIcon({ path }: { path: string }) {
  const kind = path.split('/').pop() || 'tools';
  return (
    <span className={'lib-icon glyph-' + kind} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
        <path d={shapes[kind] || shapes.tools} />
      </svg>
    </span>
  );
}
