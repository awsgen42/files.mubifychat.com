import { describe, expect, it, vi } from 'vitest';
import worker, { TransferRoom } from '../worker/index';
import type { Env } from '../worker/env';
import type { CreateSessionResponse, CreateFileItemResponse, SessionView } from '../shared/types';
import { hashToken } from '../worker/ids';

// Copy at the boundary just as Durable Object storage does. Keeping references
// would hide lost writes, especially when two participants send at once.
class Store {
  rows = new Map<string, unknown>();
  alarm = 0;
  async get(key: string | string[]) {
    return structuredClone(typeof key === 'string' ? this.rows.get(key) : new Map(key.map(k => [k, this.rows.get(k)])));
  }
  async put(key: string | Record<string, unknown>, value?: unknown) {
    for (const [k, v] of Object.entries(typeof key === 'string' ? { [key]: value } : key)) {
      this.rows.set(k, structuredClone(v));
    }
  }
  transaction(run: (tx: Store) => Promise<void>) { return run(this); }
  async setAlarm(at: number) { this.alarm = at; }
  async deleteAlarm() { this.alarm = 0; }
  async deleteAll() { this.rows.clear(); }
}

function backend() {
  const stores = new Map<string, Store>();
  const rooms = new Map<string, TransferRoom>();
  const limit = vi.fn(async () => ({ success: true }));
  const kv = { get: vi.fn(async (): Promise<unknown> => null), put: vi.fn(), delete: vi.fn() };
  const files = {
    head: vi.fn(async () => ({ size: 3 })),
    get: vi.fn(async () => ({ size: 3, body: new Response('abc').body })),
    delete: vi.fn(),
  };
  const env = {
    SESSIONS: kv, FILES: files,
    CREATE_LIMITER: { limit }, JOIN_LIMITER: { limit }, SEND_LIMITER: { limit },
    UPLOAD_LIMITER: { limit }, POLL_LIMITER: { limit },
    TRANSFER_ROOMS: {
      getByName(code: string) {
        if (!stores.has(code)) stores.set(code, new Store());
        const storage = stores.get(code)!;
        if (!rooms.has(code)) rooms.set(code, new TransferRoom({ storage } as unknown as DurableObjectState, env));
        return { fetch: (url: string, init?: RequestInit) => rooms.get(code)!.fetch(new Request(url, init)) };
      },
    },
  } as unknown as Env;
  function request(path: string, method = 'POST', token?: string, data?: unknown) {
    const headers = new Headers({
      'cf-connecting-ip': '192.0.2.1', 'x-forwarded-for': '192.0.2.2', 'x-mf-ip': '192.0.2.3',
      'content-type': 'application/json',
    });
    if (token) headers.set('authorization', 'Bearer ' + token);
    return worker.fetch(new Request('https://test.example/api/' + path, {
      method, headers, body: JSON.stringify(data),
    }), env);
  }
  async function pair(oneShot = false) {
    const created = await request('sessions/', 'POST', undefined, { oneShot });
    expect(created.status).toBe(201);
    const { code, token: host } = await created.json() as CreateSessionResponse;
    const base = 'sessions/' + code + '/';
    const joined = await request(base + 'join/');
    expect(joined.status).toBe(200);
    const { token: guest } = await joined.json() as CreateSessionResponse;
    return { base, host, guest, code };
  }
  return { request, pair, stores, rooms, kv, files, limit };
}

describe('TransferRoom worker API', () => {
  it('probes storage, supports HEAD and never caches health', async () => {
    const { request, stores } = backend();
    const response = await request('health/', 'GET');
    expect(await response.json()).toEqual({ ok: true, version: 2 });
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(stores.has('health')).toBe(true);
    expect(await (await request('health', 'HEAD')).text()).toBe('');
  });

  it('keeps concurrent sends across eviction without replacing an existing guest', async () => {
    const { pair, request, stores, rooms, kv, limit } = backend();
    const { code, base, guest, host } = await pair();
    expect(limit).toHaveBeenCalledWith({ key: '192.0.2.1' });
    expect((await request(base + 'join')).status).toBe(409);
    const long = '日'.repeat(100_000);
    const results = await Promise.all([
      request(base + 'items/text/', 'POST', guest, { text: long }),
      request(base + 'items/text', 'POST', host, { text: 'hello' }),
    ]);
    expect(results.map(r => r.status)).toEqual([201, 201]);
    expect(kv.put).not.toHaveBeenCalled();
    const store = stores.get(code)!;
    expect(store.rows.size).toBe(3);
    expect(JSON.stringify(store.rows.get('session'))).not.toContain('hello');
    rooms.delete(code);
    const state = await (await request(base, 'GET', guest)).json() as SessionView;
    expect(state.items.map(i => i.text)).toEqual(expect.arrayContaining([long, 'hello']));
    expect(state.participants).toHaveLength(2);
    expect(state.participants[0]).not.toHaveProperty('tokenHash');
    expect((await request(base + 'end/', 'POST', host)).status).toBe(200);
    expect(store.rows.size).toBe(0);
    expect((await request(base, 'GET', guest)).status).toBe(404);
  });

  it('shares pairing limits but isolates polls by room and returns the refreshed deadline', async () => {
    const { pair, request, limit, stores } = backend();
    const a = await pair();
    const b = await pair();
    expect(limit).toHaveBeenLastCalledWith({ key: '192.0.2.1' });
    vi.useFakeTimers();
    try {
      vi.setSystemTime(Date.now() + 6 * 60_000);
      for (const { base, code, host } of [a, b]) {
        const response = await request(base, 'GET', host);
        const state = await response.json() as SessionView;
        expect(limit).toHaveBeenLastCalledWith({ key: '192.0.2.1/' + code });
        expect(state.expiresAt).toBe(Date.now() + 15 * 60_000);
        expect(state.expiresAt).toBe(stores.get(code)!.alarm);
      }
    } finally { vi.useRealTimers(); }
  });

  it('permits one claim across simultaneous download requests and expires file data', async () => {
    const { pair, request, stores, rooms, files } = backend();
    const { code, base, guest, host } = await pair(true);
    const file = await request(base + 'items/file/', 'POST', host, { name: 'a.txt', size: 3 });
    const { item } = await file.json() as CreateFileItemResponse;
    expect(item).not.toHaveProperty('key');
    const path = base + 'items/' + item.id + '/';
    expect((await request(path + 'complete/', 'POST', guest)).status).toBe(401);
    expect((await request(path + 'complete/', 'POST', host)).status).toBe(200);
    const claim = () => request(path + 'download/', 'GET', guest);
    const responses = await Promise.all([claim(), claim()]);
    expect(responses.map(r => r.status).sort()).toEqual([200, 404]);
    expect(await responses.find(r => r.ok)!.text()).toBe('abc');
    expect(files.get).toHaveBeenCalledTimes(1);
    const store = stores.get(code)!;
    vi.useFakeTimers();
    try {
      vi.setSystemTime(store.alarm + 1);
      await rooms.get(code)!.alarm();
    } finally { vi.useRealTimers(); }
    expect(files.delete).toHaveBeenCalled();
    expect(store.rows.size).toBe(0);
  });

  it('reads still-live legacy KV sessions', async () => {
    const { request, kv } = backend();
    const now = Date.now();
    kv.get.mockResolvedValueOnce({
      id: 'legacy', code: '123456', status: 'waiting', createdAt: now, lastActivity: now,
      hardExpiresAt: now + 86_400_000, version: 1, oneShot: false, bytesUsed: 0, items: [],
      participants: [{ role: 'host', joinedAt: now, tokenHash: await hashToken('legacy-token') }],
    });
    const result = await request('sessions/123456/', 'GET', 'legacy-token');
    expect(result.status).toBe(200);
    expect(await result.json()).toMatchObject({ code: '123456', you: 'host' });
    expect(kv.get).toHaveBeenCalledWith('session:123456', 'json');
  });
});
