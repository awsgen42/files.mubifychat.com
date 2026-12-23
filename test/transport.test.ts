import { describe, expect, it } from 'vitest';
import { api, apiUrl } from '../lib/api';

describe('transfer gateway', () => {
  it('routes metadata and resumed uploads through the website', () => {
    expect(api.probeUrl()).toBe('/api/health/');
    expect(api.partsUrl('001123', 'i')).toBe('/api/sessions/001123/items/i/parts/');
    expect(apiUrl('https://origin.example/api/sessions/123456/items/item/blob')).toBe('/api/sessions/123456/items/item/blob/');
  });
  it('retains the escaped file grant on the same host', () => {
    expect(api.downloadUrl('123456','a+b#','i')).toBe('/api/sessions/123456/items/i/download/?t=a%2Bb%23');
    expect(() => apiUrl('https://origin.example/other')).toThrow();
  });
});
