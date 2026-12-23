import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export default function NotFound() {
  return (
    <div className="site-frame">
      <SiteHeader path="/404" />
      <main className="missing">
        <h1>Page not found</h1>
        <p>Check the link or start a new transfer.</p>
        <Link href="/">Back to MubiFiles</Link>
      </main>
      <SiteFooter />
    </div>
  );
}
