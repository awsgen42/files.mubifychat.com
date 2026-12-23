'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { api } from './api';

export const PROBE_TIMEOUT_MS = 8_000;
export const REACHABILITY_TTL_MS = 30_000;

// A login splash, a cached HTML shell or a CDN error is not an API health response.
export async function probeReachable(url: string, timeoutMs: number = PROBE_TIMEOUT_MS): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: 'GET', cache: 'no-store', signal: controller.signal, credentials: 'omit', redirect: 'error',
    });
    if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return false;
    const info = await response.json();
    return info?.ok === true && info.version >= 2;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

let reachable = true;
let checkedAt = 0;
let readingVersion = 0;
let pollDriven = false;
const listeners = new Set<() => void>();

export function reportReachable(value: boolean) {
  readingVersion++;
  checkedAt = Date.now();
  if (reachable === value) return;
  reachable = value;
  listeners.forEach(listener => listener());
}

export function setPollDriven(value: boolean) {
  pollDriven = value;
}

// A slow health check must not block Start or the sixth digit of a valid code.
// A user action reaches the real endpoint whenever the network is available.
export async function ensureReachable(force = false): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    reportReachable(false);
    return false;
  }
  if (!force && (pollDriven || !checkedAt || Date.now() - checkedAt < REACHABILITY_TTL_MS)) return reachable;
  const version = ++readingVersion;
  const result = await probeReachable(api.probeUrl());
  if (version === readingVersion) reportReachable(result);
  return reachable;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useReachability(): boolean {
  const value = useSyncExternalStore(subscribe, () => reachable, () => true);
  useEffect(() => {
    const offline = () => reportReachable(false);
    const check = () => { if (!pollDriven) void ensureReachable(true); };
    const focused = () => { if (document.visibilityState === 'visible' && !pollDriven) void ensureReachable(!reachable); };
    window.addEventListener('offline', offline);
    window.addEventListener('online', check);
    window.addEventListener('focus', focused);
    document.addEventListener('visibilitychange', focused);
    check();
    return () => {
      window.removeEventListener('offline', offline);
      window.removeEventListener('online', check);
      window.removeEventListener('focus', focused);
      document.removeEventListener('visibilitychange', focused);
    };
  }, []);
  useEffect(() => {
    if (value) return;
    let disposed = false;
    let delay = 3000;
    let timer: ReturnType<typeof setTimeout>;
    const retry = async () => {
      if (disposed || reachable) return;
      if (document.visibilityState === 'visible' && !pollDriven && navigator.onLine !== false) {
        if (await ensureReachable(true)) return;
        delay = Math.min(30_000, delay * 2);
      }
      if (!disposed) timer = setTimeout(retry, delay);
    };
    timer = setTimeout(retry, delay);
    return () => { disposed = true; clearTimeout(timer); };
  }, [value]);
  return value;
}
