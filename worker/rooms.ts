import { handleApi, purgeObjects, streamUpload, type UploadPlan } from './api';
import { readConfig, type Env } from './env';
import { ApiError, apiError, badRequest, clientIp, json, notFound, tooLarge } from './http';
import { generateCode, isValidCode } from './ids';
import { abortSessionUploads } from './multipart';
import { enforceLimit, enforcePollLimit } from './ratelimit';
import { RoomStorage } from './room-storage';
import { idleExpiresAt } from './session';

/**
 * Requests for one six-digit code always reach the same object. Queue whole
 * metadata operations because an await on R2, KV or Web Crypto allows another
 * event to enter before the first one commits. File bodies stay at the edge.
 */
export class TransferRoom {
  private tail = Promise.resolve();

  constructor(private readonly state: DurableObjectState, private readonly env: Env) {}

  private serialized<T>(work: () => Promise<T>): Promise<T> {
    const result = this.tail.then(work);
    this.tail = result.then(() => undefined, () => undefined);
    return result;
  }

  fetch(request: Request): Promise<Response> {
    return this.serialized(async () => {
      const url = new URL(request.url);
      if (url.pathname === '/api/health/') {
        await this.state.storage.get('health');
        return json({ ok: true, version: 2 });
      }
      // Only dispatchRoom can call the object. It chooses the candidate code
      // for creation and replaces all client-supplied internal headers.
      const code = request.headers.get('x-mf-code');
      if (!isValidCode(code)) return apiError(notFound());
      const creation = url.pathname.split('/').filter(Boolean).length === 2;
      const storage = this.state.storage;
      const room = creation || await storage.get('session') ? new RoomStorage(code, storage) : undefined;
      try {
        // Old deployments created sessions in KV. Keep them there until their
        // existing deadline and protect their mutations with the same queue.
        return await handleApi(request, { ...this.env, room }, url);
      } catch (error) {
        if (error instanceof ApiError) return apiError(error);
        throw error;
      }
    });
  }

  alarm(): Promise<void> {
    return this.serialized(async () => {
      const storage = this.state.storage;
      const session = await storage.get<import('./session').StoredSession>('session');
      if (!session) return;
      const deadline = idleExpiresAt(session, readConfig(this.env));
      if (Date.now() < deadline) {
        await storage.setAlarm(deadline);
        return;
      }
      // The stored header has every file handle, so cleanup never needs to
      // read the separate rows containing message text.
      await abortSessionUploads(this.env, session);
      await purgeObjects(this.env, session);
      await new RoomStorage(session.code, storage).clear();
    });
  }
}

/** Buffer small JSON only, before entering the per-code queue. */
async function metadata(request: Request): Promise<Uint8Array | undefined> {
  if (request.method !== 'POST' || !request.body) return undefined;
  const limit = 1024 * 1024;
  const reader = request.body.getReader();
  const blocks: Uint8Array[] = [];
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > limit) {
      void reader.cancel();
      throw tooLarge('Transfer details are too large.');
    }
    blocks.push(value);
  }
  const data = new Uint8Array(length);
  let offset = 0;
  for (const block of blocks) {
    data.set(block, offset);
    offset += block.byteLength;
  }
  return data;
}

export async function dispatchRoom(request: Request, env: Env, url: URL): Promise<Response> {
  const method = request.method;
  if (/^\/api\/health\/?$/.test(url.pathname) && (method === 'GET' || method === 'HEAD')) {
    const health = await env.TRANSFER_ROOMS.getByName('health').fetch(new URL('/api/health/', url));
    return method === 'HEAD' ? new Response(null, health) : health;
  }
  const paths = url.pathname.split('/').filter(Boolean);
  if (paths[1] !== 'sessions') throw notFound('Unknown endpoint.');
  const create = method === 'POST' && paths.length === 2;
  if (!create && !isValidCode(paths[2])) throw notFound();

  const ip = clientIp(request);
  if (create) await enforceLimit(env.CREATE_LIMITER, ip);
  else if (method === 'POST' && paths[3] === 'join') await enforceLimit(env.JOIN_LIMITER, ip);
  else if (method === 'POST' || method === 'DELETE') await enforceLimit(env.SEND_LIMITER, ip);
  else if (method === 'PUT') await enforceLimit(env.UPLOAD_LIMITER, ip);
  else if (method === 'GET') await enforcePollLimit(env, ip, paths[2]);
  else throw notFound();

  const headers = new Headers();
  for (const name of ['authorization', 'range', 'content-type']) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  headers.set('x-mf-ip', ip);
  if (method === 'PUT') headers.set('x-mf-length', request.headers.get('content-length') ?? '');
  const body = await metadata(request);
  for (let attempt = 0; attempt < 8; attempt++) {
    const code = create ? generateCode() : paths[2];
    headers.set('x-mf-code', code);
    const stub = env.TRANSFER_ROOMS.getByName(code);
    const response = await stub.fetch(request.url, { method, headers, body });
    if (create && response.status === 409) {
      await response.body?.cancel();
      continue;
    }
    // A successful internal PUT returns an authorization plan. None of those
    // fields are sent back to the browser, including the R2 object key.
    if (method === 'PUT' && response.ok) {
      const plan = await response.json<UploadPlan>();
      if (!request.body && plan.size !== 0) throw badRequest('Missing request body.');
      return streamUpload(env, request, plan);
    }
    return response;
  }
  throw new ApiError(503, 'no_code', 'Could not allocate a code right now. Please try again.');
}
