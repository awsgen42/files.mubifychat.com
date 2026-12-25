/**
 * The blog index. Keep posts useful, specific and tied to real MubiFiles tools.
 * Avoid publishing thin pages just to inflate the URL count.
 */
export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  published: string;
  tool: { path: string; name: string };
  hook: string;
}

export const POSTS: readonly BlogPost[] = [
  {
    slug: 'how-to-open-a-001-file',
    title: 'How to open a .001 file',
    description: 'A .001 file can be one part of a split archive or a raw split file. Learn how to identify the format and reassemble it safely.',
    published: '2026-08-17',
    tool: { path: '/tools/split-file', name: 'the file joiner' },
    hook: 'How to distinguish a split archive from a raw file part.',
  },
  {
    slug: 'send-a-file-too-big-for-email',
    title: 'How to send a file that is too big for WhatsApp or email',
    description: 'Compare file splitting, cloud links, direct transfers and USB drives when an attachment is too large to send.',
    published: '2026-08-17',
    tool: { path: '/tools/split-file', name: 'the file splitter' },
    hook: 'Choose a method based on file size, privacy and the recipient.',
  },
  {
    slug: 'verify-a-download-with-sha256',
    title: 'How to verify a download with SHA-256',
    description: 'Check a downloaded file on Windows, macOS, Linux or in your browser, and understand what a matching checksum does and does not prove.',
    published: '2026-08-17',
    tool: { path: '/tools/checksum', name: 'the checksum tool' },
    hook: 'Verify file integrity without uploading the file.',
  },
  {
    slug: 'extract-frames-from-video-without-uploading',
    title: 'How to extract frames from a video without uploading it',
    description: 'Learn how browser-based video frame extraction works, which formats may be supported and how to save still images locally.',
    published: '2026-08-17',
    tool: { path: '/tools/video-frames', name: 'the frame extractor' },
    hook: 'Extract still images while keeping the video on your device.',
  },
  {
    slug: 'the-risk-of-uploading-files-to-online-tools',
    title: 'Why uploading your files to an online tool is a risk',
    description: 'Understand the privacy trade-offs of online converters and learn how to check whether a browser tool uploads your files.',
    published: '2026-08-17',
    tool: { path: '/tools', name: 'the online tools' },
    hook: 'How to check whether a website sends your file to a server.',
  },
  {
    slug: 'transfer-files-android-to-pc-without-usb',
    title: 'How to Transfer Files from Android to PC Without a USB Cable',
    description: 'Compare Quick Share, LocalSend and browser-based file transfer tools for moving photos, videos and documents from Android to a Windows PC without a cable.',
    published: '2026-12-25',
    tool: { path: '/', name: 'MubiFiles file sharing' },
    hook: 'Three practical ways to move files without a cable, and when each one makes sense.',
  },
];

export const BLOG_TITLE = 'Notes on moving files around';
export const BLOG_DESCRIPTION =
  'Practical guides about file sharing, file formats, checksums, privacy and browser-based tools from the people who build MubiFiles.';

export function postBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function postsForTool(toolPath: string): BlogPost[] {
  return POSTS.filter((post) => post.tool.path === toolPath);
}

export function formatPublished(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  return `${day} ${months[month - 1]} ${year}`;
}
