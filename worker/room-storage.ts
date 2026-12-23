import type { Config, Env } from './env';
import { idleExpiresAt, sessionIdKey, type StoredSession } from './session';

/**
 * An immutable text value gets its own SQLite-backed storage key. Fifty long
 * messages can exceed the size of a single row. The header preserves ordering,
 * participant hashes, upload handles and the signal slots, never the file bytes.
 */
export class RoomStorage {
  constructor(readonly code: string, readonly storage: DurableObjectStorage) {}

  async load(): Promise<StoredSession | null> {
    const record = await this.storage.get<StoredSession>('session');
    if (!record) return null;
    const messages = record.items.filter(item => item.kind === 'text');
    if (messages.length > 0) {
      const payloads = await this.storage.get<string>(messages.map(item => 'text/' + item.id));
      for (const item of messages) {
        const value = payloads.get('text/' + item.id);
        if (value === undefined) throw new Error('Missing room message');
        item.text = value;
      }
    }
    return record;
  }

  async save(env: Env, session: StoredSession, config: Config): Promise<void> {
    const previous = await this.storage.get<StoredSession>('session');
    if (session.code !== this.code || (previous && previous.id !== session.id)) throw new Error('Room mismatch');

    // The existing cron can distinguish unused R2 files without querying every
    // Durable Object. No room or participant data is written to this marker.
    if (session.items.some(i => i.key) && !previous?.items.some(i => i.key)) {
      await env.SESSIONS.put(sessionIdKey(session.id), 'v2', {
        expirationTtl: Math.max(60, Math.ceil((session.hardExpiresAt - Date.now()) / 1000)),
      });
    }

    const known = new Set(previous?.items.map(item => item.id));
    const inserts: Record<string, string> = {};
    const items = session.items.map(({ text, ...item }) => {
      if (text !== undefined && !known.has(item.id)) inserts['text/' + item.id] = text;
      return item;
    });
    await this.storage.transaction(async tx => {
      if (Object.keys(inserts).length) await tx.put(inserts);
      await tx.put('session', { ...session, items });
      await tx.setAlarm(idleExpiresAt(session, config));
    });
  }

  async clear() {
    await this.storage.deleteAll();
    await this.storage.deleteAlarm();
  }
}
