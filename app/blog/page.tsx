import { LibraryIcon } from '@/components/LibraryIcon';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ContentPageCta, ContentPageShell } from '@/components/ContentPageShell';
import { BLOG_DESCRIPTION, BLOG_TITLE, POSTS, formatPublished } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';

const PATH = '/blog';

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: 'Notes on Moving Files Around — the Mubifiles blog',
  description: BLOG_DESCRIPTION,
  type: 'website',
});

export default function BlogIndexPage() {
  return (
    <ContentPageShell breadcrumbName="Blog" path={PATH}>
      <section className="journal">
        <div className="directory-title"><div>
          <h1>{BLOG_TITLE}</h1>
          <p>Practical guides from the people who build MubiFiles.</p>
        </div></div>
        <ul>
          {POSTS.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="post-preview">
                <div className="cover" aria-hidden="true">
                  <LibraryIcon path={post.slug.includes('email') ? 'email' : post.tool.path} />
                </div>
                <div>
                  <time dateTime={post.published}>{formatPublished(post.published)}</time>
                  <h2>{post.title}</h2>
                  <p>{post.hook}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ContentPageCta
        heading="Move a file between two devices"
        body="A six-digit code on each end. No account, nothing to install, and the session deletes itself."
      />
    </ContentPageShell>
  );
}
