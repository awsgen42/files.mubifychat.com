import Link from 'next/link';

const links = [
  ['/', 'Transfer'], ['/tools', 'Tools'], ['/blog', 'Blog'], ['/privacy', 'Web privacy'],
  ['/android/privacy', 'Android privacy'], ['/terms', 'Terms'], ['/report', 'Report abuse'],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>A <a href="https://mubifychat.com">MubifyChat</a> project, from AuMu</p>
      <nav aria-label="Footer">
        {links.map(([href, name]) => <Link key={href} href={href}>{name}</Link>)}
      </nav>
    </footer>
  );
}
