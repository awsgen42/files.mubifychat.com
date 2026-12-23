import type { Env, RateLimiterBinding } from './env';
import { rateLimited } from './http';

/** Only use the connecting address Cloudflare established for this request.
 * A proxy may share one bucket across clients. Forwarded headers are untrusted.
 */
export async function enforceLimit(limiter: RateLimiterBinding, ip: string): Promise<void> {
  if (ip === 'unknown') return;
  const { success } = await limiter.limit({ key: ip });
  if (!success) throw rateLimited();
}

/** Regular polls share a budget across the two devices in a room. Other
 * rooms using the same proxy egress cannot exhaust that room's allowance.
 * Pairing and creation retain separate address-wide budgets.
 */
export function enforcePollLimit(env: Env, ip: string, code?: string): Promise<void> {
  const key = code && ip !== 'unknown' ? ip + '/' + code : ip;
  return enforceLimit(env.POLL_LIMITER, key);
}
