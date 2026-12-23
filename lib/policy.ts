/**
 * Facts about how the service actually behaves, shared by every page that
 * states them — /report, /privacy and /terms.
 *
 * These are not marketing copy. Each one is derived from the implementation
 * and must be updated together with it:
 *
 *   browser storage     lib/uploads.ts, lib/useTheme.ts, public/sw.js
 *   idle / hard limit   wrangler.jsonc SESSION_IDLE_TTL_SECONDS, SESSION_MAX_TTL_SECONDS
 *   size limits         shared/limits.ts, mirrored in wrangler.jsonc
 *   IP handling         worker/rooms.ts, worker/ratelimit.ts and worker/quota.ts
 *   deletion            worker/rooms.ts alarm, worker/api.ts purgeObjects, worker/index.ts collectGarbage
 *
 * A policy that misdescribes the architecture is worse than no policy, so
 * prefer deleting a sentence here over letting it go stale.
 */

import {
  MAX_FILE_BYTES,
  MAX_SESSION_BYTES,
  QUOTA_KEY_TTL_SECONDS,
  IP_DAILY_BYTE_QUOTA,
  RATE_LIMIT_WINDOW_SECONDS,
  formatLimit,
} from '@/shared/limits';

export const ABUSE_EMAIL = 'abuse@mubifiles.com';

export const SESSION_IDLE_MINUTES = 15;
export const SESSION_HARD_LIMIT_HOURS = 24;
/** Written out, not in megabytes: the limits are gigabytes now. */
export const MAX_FILE_LABEL = formatLimit(MAX_FILE_BYTES);
export const MAX_SESSION_LABEL = formatLimit(MAX_SESSION_BYTES);

// The short explanation also appears on the abuse reporting page.
export const IP_HANDLING =
  'We use the connecting IP address to limit requests and upload volume. Several devices can share a limit if they use the same network or proxy.';

export const IP_HANDLING_DETAIL = [
  `Cloudflare counts requests over ${RATE_LIMIT_WINDOW_SECONDS}-second windows. It uses the IP address it sees, which can be a proxy address, to limit new sessions, pairing attempts, messages, uploads, downloads and session checks.`,
  `When the daily upload limit is enabled, a network can upload up to ${formatLimit(IP_DAILY_BYTE_QUOTA)} per UTC day. Cloudflare KV stores a byte count under a key derived from the date and IP address using a secret. The counter contains no filenames or message text. It expires ${Math.round(QUOTA_KEY_TTL_SECONDS / 3600)} hours after its last update.`,
  'For direct transfers, the two browsers exchange connection details through the session. Depending on the browser, these details may include a local network address or a temporary device name. The paired device can see them.',
] as const;

/** Local storage is separate from the server records and their expiry timers. */
export const LOCAL_STORAGE_ITEMS = [
  {
    key: 'mubifiles.session',
    what: 'The session code and this device’s access token let the browser reconnect after a refresh or network interruption.',
    why: 'The site clears the current pairing when you end it or when the browser confirms the session has expired.',
  },
  {
    key: 'mubifiles.uploads',
    what: 'For resumable uploads, the browser remembers the file name, size, modification time, session code, upload identifiers, pause status and completed parts.',
    why: 'This lets you resume by selecting the same file. The site clears the entry when it confirms completion or cancellation, or clears the session.',
  },
  {
    key: 'mubifiles.theme',
    what: 'Your light or dark theme preference.',
    why: 'It stays here until you change it, switch back to the system theme or clear site data.',
  },
] as const;

export const CACHE_STORAGE = {
  what: 'The site caches its pages, scripts and images so you can open it offline.',
  why: 'The service worker excludes transfer requests, shared text and downloaded files from this cache.',
} as const;

export const SUBPROCESSORS = [
  {
    name: 'Vercel',
    role: 'Hosts the website and forwards transfer requests to Cloudflare. This proxy can process session codes, access tokens, shared text, file details and the contents of cloud uploads and downloads that pass through it.',
  },
  {
    name: 'Cloudflare',
    role: 'Cloudflare Workers processes transfer requests. Each session code maps to a Durable Object with SQLite storage for session details and messages. Older sessions may remain in Cloudflare KV until they close. KV also holds temporary file cleanup markers and daily quota counters. R2 stores cloud files and unfinished upload parts. When signed uploads are enabled, a browser can send a file directly to R2.',
  },
] as const;
