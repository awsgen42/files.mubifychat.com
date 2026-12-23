import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TOOLS } from '../lib/tools';

const page = (path: string) => readFileSync('out/' + path + 'index.html', 'utf8').split('</body>')[0];

describe.skipIf(!existsSync('out'))('MubiFiles navigation and privacy', () => {
  it('ships the directory with real links to every tool before hydration', () => {
    const source = page('tools/');
    for (const tool of TOOLS) expect(source).toContain('href="' + tool.path + '/"');
    expect(source).toContain('aria-label="Search tools"');
  });

  it('links the browser and Android policies without applying web expiry to the app', () => {
    const app = page('android/privacy/');
    expect(page('privacy/')).toContain('href="/android/privacy/"');
    expect(app).toContain('href="/privacy/"');
    expect(app).toContain('href="mailto:');
    expect(app).not.toContain('"@type":"WebApplication"');
    expect(page('')).toContain('"@type":"WebApplication"');
    expect(app).not.toContain('Files are deleted when the session ends.');
    expect(app).not.toContain('Files are deleted automatically when the session closes.');
  });

  it('retains deep links to each Android privacy section', () => {
    const app = page('android/privacy/');
    for (const id of ['connecting-phones', 'what-the-other-phone-receives', 'other-apps-and-services', 'storage-and-deletion', 'contact']) {
      expect(app).toContain('href="#' + id + '"');
      expect(app).toContain('id="' + id + '"');
    }
  });

  it('keeps one autofill field for the entire six-digit code', () => {
    const home = page('');
    expect(home.match(/<input[^>]*aria-label="Session code"[^>]*>/g)).toHaveLength(1);
    expect(home).toContain('one-time-code');
    expect(home.match(/<h1\b/g)).toHaveLength(1);
  });
});
