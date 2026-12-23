import { afterEach, describe, expect, it, vi } from 'vitest';
import { ensureReachable, probeReachable, reportReachable } from '../lib/reachability';

const healthy = () => Response.json({ ok: true, version: 2 });

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const stubFetch = (impl: (url: string, init: RequestInit) => Promise<Response>) => {
  const spy = vi.fn(impl);
  vi.stubGlobal('fetch', spy);
  return spy;
};

describe('probeReachable', () => {
  it('requires a functioning session service, not just an HTTP response', async () => {
    stubFetch(async () => healthy());
    expect(await probeReachable('/api/health/')).toBe(true);
    for (const response of [
      new Response('<html>Wi-Fi portal</html>'),
      Response.json({ ok: false }), Response.json({ ok: true, version: 1 }),
      ...[404, 429, 500, 503].map(status => new Response(null, { status })),
    ]) {
      stubFetch(async () => response);
      expect(await probeReachable('/api/health/')).toBe(false);
    }
  });

  it('treats a thrown request as unreachable', async () => {
    // What a dead hotspot or a refused connection actually produces.
    stubFetch(async () => {
      throw new TypeError('Failed to fetch');
    });
    expect(await probeReachable('/api/')).toBe(false);
  });

  it('treats a request that never answers as unreachable', async () => {
    // The case navigator.onLine misses: the socket opens and nothing comes
    // back. Without the timeout this would hang until TCP gave up.
    stubFetch(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
        }),
    );
    const started = Date.now();
    expect(await probeReachable('/api/', 40)).toBe(false);
    expect(Date.now() - started).toBeLessThan(1000);
  });

  it('checks the response body without caching or credentials', async () => {
    const spy = stubFetch(async () => new Response(null, { status: 404 }));
    await probeReachable('/api/');
    const [url, init] = spy.mock.calls[0];
    expect(url).toBe('/api/');
    expect(init.method).toBe('GET');
    expect(init.credentials).toBe('omit');
    // A cached answer would report the last visit's connectivity, not this one.
    expect(init.cache).toBe('no-store');
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });

  it('does not leave its timer running once a response arrives', async () => {
    vi.useFakeTimers();
    const clear = vi.spyOn(globalThis, 'clearTimeout');
    stubFetch(async () => new Response(null, { status: 200 }));
    await probeReachable('/api/');
    expect(clear).toHaveBeenCalled();
  });
});

it('ignores an earlier successful probe after losing connectivity', async () => {
  let respond!: (response: Response) => void;
  stubFetch(() => new Promise(resolve => { respond = resolve; }));
  const beforeDisconnect = ensureReachable(true);
  reportReachable(false);
  respond(healthy());
  expect(await beforeDisconnect).toBe(false);
  stubFetch(async () => healthy());
  expect(await ensureReachable(true)).toBe(true);
});
