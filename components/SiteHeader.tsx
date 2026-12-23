import Link from 'next/link';
import type { ReactNode } from 'react';
import { LogoMark } from './Icons';
import { ThemeToggle } from './ThemeToggle';
import { buttonClasses } from '@/lib/styles';

const sections = [
  { label: 'Transfer', href: '/' },
  { label: 'Tools', href: '/tools' },
  { label: 'Blog', href: '/blog' },
];

export function SiteHeader({ path, actions }: { path: string; actions?: ReactNode }) {
  return (
    <header className="mast">
      <Link className="wordmark" href="/" aria-label="MubiFiles home">
        <span className="brand-icon"><LogoMark width={40} height={40} /></span>
        <span>MubiFiles</span>
      </Link>
      <nav className="site-tabs" aria-label="Main">
        {sections.map(({ label, href }) => {
          const current = path === href ? 'page' : path.startsWith(href + '/') ? 'true' : undefined;
          return (
            <Link key={href} href={href} aria-current={current}
              className={buttonClasses('ghost', 'min-h-11' + (current ? ' bg-accent-soft text-accent' : ''))}>
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="mast-actions">
        {actions || <Link className="help-link" href="/#how-it-works">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9.3" /><path d="M9.4 9.4a2.65 2.65 0 1 1 4.1 2.2Q12 12.5 12 14m0 3v.05" />
          </svg>
          How it works
        </Link>}
        <ThemeToggle />
      </div>
    </header>
  );
}
