import type {
  ApiErrorBody,
  CreateFileItemResponse,
  CreateSessionResponse,
  JoinSessionResponse,
  SessionView,
  SignalRole,
  UploadedPart,
} from '@/shared/types';

// All browser calls, including file bodies, use the origin that served the UI.
// The static host forwards /api/ server-side. A Worker-hosted build handles it directly.
export function apiUrl(path: string): string {
  const url = new URL(path, 'https://local.invalid');
  if (!url.pathname.startsWith('/api/')) throw new Error('Invalid transfer endpoint.');
  return url.pathname.replace(/\/?$/, '/') + url.search;
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const headers = new Headers(init.headers);
  if (token) headers.set('authorization', `Bearer ${token}`);
  if (init.body) headers.set('content-type', 'application/json');

  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (init.signal?.aborted) cancel();
  init.signal?.addEventListener('abort', cancel, { once: true });
  const timer = setTimeout(cancel, 20_000);
  try {
    const response = await fetch(apiUrl(path), {
      ...init, headers, signal: controller.signal, cache: 'no-store', redirect: 'error',
      credentials: 'omit', referrerPolicy: 'no-referrer',
    });
    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as ApiErrorBody | null;
      const message = response.status === 429
        ? 'Too many requests. Wait a moment and try again.'
        : 'The transfer service is temporarily unavailable. Please try again.';
      throw new ApiError(response.status, body?.error || 'service_unavailable', body?.message || message);
    }
    if (!response.headers.get('content-type')?.includes('application/json')) {
      throw new ApiError(502, 'bad_response', 'The transfer service did not respond. Please retry.');
    }
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError || init.signal?.aborted) throw error;
    throw new ApiError(0, 'network', controller.signal.aborted
      ? 'The transfer service took too long to respond. Please try again.'
      : 'Connection interrupted. Check your network and try again.');
  } finally {
    clearTimeout(timer);
    init.signal?.removeEventListener('abort', cancel);
  }
}

export const api = {
  createSession: (oneShot: boolean) =>
    request<CreateSessionResponse>('/api/sessions', { method: 'POST', body: JSON.stringify({ oneShot }) }),

  joinSession: (code: string) =>
    request<JoinSessionResponse>(`/api/sessions/${code}/join`, { method: 'POST' }),

  getSession: (code: string, token: string, signal?: AbortSignal) =>
    request<SessionView>(`/api/sessions/${code}`, { signal }, token),

  sendText: (code: string, token: string, text: string) =>
    request<SessionView>(`/api/sessions/${code}/items/text`, { method: 'POST', body: JSON.stringify({ text }) }, token),

  /**
   * One half of a WebRTC handshake. The peer reads it on its next poll, which
   * is why a direct transfer needs no signalling service of its own.
   */
  sendSignal: (code: string, token: string, role: SignalRole, sdp: string) =>
    request<SessionView>(
      `/api/sessions/${code}/items/signal`,
      { method: 'POST', body: JSON.stringify({ role, sdp }) },
      token,
    ),

  createFileItem: (code: string, token: string, file: File) =>
    request<CreateFileItemResponse>(
      `/api/sessions/${code}/items/file`,
      { method: 'POST', body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }) },
      token,
    ),

  completeUpload: (code: string, token: string, itemId: string, parts?: UploadedPart[]) =>
    request<SessionView>(
      `/api/sessions/${code}/items/${itemId}/complete`,
      { method: 'POST', ...(parts ? { body: JSON.stringify({ parts }) } : {}) },
      token,
    ),

  // Rebuilt rather than remembered: a resumed upload no longer has the create
  // response that carried it, and this shape is fixed by the API.
  partsUrl: (code: string, itemId: string) => apiUrl(`/api/sessions/${code}/items/${itemId}/parts`),

  cancelItem: (code: string, token: string, itemId: string) =>
    request<SessionView>(`/api/sessions/${code}/items/${itemId}`, { method: 'DELETE' }, token),

  endSession: (code: string, token: string) =>
    request<{ ok: true }>(`/api/sessions/${code}/end`, { method: 'POST' }, token),

  probeUrl: () => apiUrl('/api/health/'),

  downloadUrl: (code: string, token: string, itemId: string) =>
    apiUrl(`/api/sessions/${code}/items/${itemId}/download?t=${encodeURIComponent(token)}`),
};

export interface UploadProgress {
  loaded: number;
  total: number;
}

/**
 * `fetch` gives no upload progress, so uploads go through XHR. One PUT of a
 * body, used for whole files on the single-request path and for individual
 * parts on the multipart one.
 *
 * `authorize` is false for a presigned URL: it signs only the host, so any
 * extra header invalidates the signature.
 */
function putWithProgress(
  url: string,
  body: Blob,
  headers: Record<string, string>,
  authorize: string | null,
  onProgress: (progress: UploadProgress) => void,
  signal?: AbortSignal,
): Promise<XMLHttpRequest> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    if (signal?.aborted) {
      reject(new ApiError(0, 'aborted', 'Upload cancelled.'));
      return;
    }
    xhr.open('PUT', authorize ? apiUrl(url) : url, true);
    xhr.timeout = 180_000;
    xhr.ontimeout = () => reject(new ApiError(0, 'timeout', 'Upload timed out. Check your connection.'));

    for (const [name, value] of Object.entries(headers)) xhr.setRequestHeader(name, value);
    if (authorize) xhr.setRequestHeader('authorization', `Bearer ${authorize}`);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress({ loaded: event.loaded, total: event.total });
    };
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve(xhr)
        : reject(new ApiError(xhr.status, 'upload_failed', 'Upload failed. Please try again.'));
    xhr.onerror = () => reject(new ApiError(0, 'network', 'Network error during upload.'));
    xhr.onabort = () => reject(new ApiError(0, 'aborted', 'Upload cancelled.'));

    signal?.addEventListener('abort', () => xhr.abort(), { once: true });
    xhr.send(body);
  });
}

/** Single-request upload: the whole file in one PUT. */
export function uploadFile(
  target: { mode: 'presign' | 'proxy' | 'multipart'; url: string; headers: Record<string, string> },
  file: File,
  token: string,
  onProgress: (progress: UploadProgress) => void,
  signal?: AbortSignal,
): Promise<void> {
  return putWithProgress(
    target.url,
    file,
    target.headers,
    target.mode === 'presign' ? null : token,
    onProgress,
    signal,
  ).then(() => undefined);
}

/**
 * Uploads one part and returns what R2 recorded for it.
 *
 * The etag is passed through untouched. R2 compares it exactly at completion,
 * so normalising it here — stripping quotes, changing case — would break the
 * upload at the last step with an error that blames the wrong thing.
 */
export async function uploadPart(
  partsUrl: string,
  partNumber: number,
  body: Blob,
  token: string,
  onProgress: (progress: UploadProgress) => void,
  signal?: AbortSignal,
): Promise<UploadedPart> {
  const xhr = await putWithProgress(`${partsUrl.replace(/\/$/, '')}/${partNumber}`, body, {}, token, onProgress, signal);
  const parsed = JSON.parse(xhr.responseText) as Partial<UploadedPart>;
  if (typeof parsed.etag !== 'string' || !parsed.etag) {
    throw new ApiError(0, 'upload_failed', 'The server did not confirm that part.');
  }
  return { partNumber, etag: parsed.etag };
}

/** Aborts are the user's decision and 4xx will not fix itself; the rest might. */
export function isRetryable(error: unknown): boolean {
  if (!(error instanceof ApiError)) return false;
  if (error.code === 'aborted') return false;
  return error.status === 0 || error.status === 429 || error.status >= 500;
}
