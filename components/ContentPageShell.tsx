import { LibraryIcon } from './LibraryIcon';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { buildFaqSchema, type FaqEntry } from '@/lib/faq';
import { buildArticleSchema, buildBreadcrumbSchema } from '@/lib/seo';

/**
 * Shared chrome for static content pages: header, breadcrumb, footer and the
 * per-page JSON-LD. The schema lives here rather than in the root layout so a
 * page only ever advertises the FAQ it actually renders — and a page without
 * one, like /report, emits no FAQPage at all.
 */
export function ContentPageShell({
  breadcrumbName,
  path,
  faq,
  article,
  title,
  subhead,
  tool,
  children,
}: {
  breadcrumbName: string;
  path: string;
  /** Omit on pages that have no FAQ; no FAQPage schema is emitted then. */
  faq?: readonly FaqEntry[];
  /**
   * Set on a blog post, which gets BlogPosting instead of FAQPage.
   *
   * Deliberately separate from `faq` rather than another flavour of it: a post
   * is an article with a date and an author, an FAQ is a list of questions the
   * page actually renders, and a page that claimed both without showing both
   * would be the exact mismatch the FAQPage placement check exists to catch.
   */
  article?: { headline: string; description: string; published: string };
  /**
   * The page heading. Supplying it opts into the tool-page ordering below;
   * omitting it leaves the page to render its own <h1> among the children,
   * which is what the prose pages do.
   */
  title?: string;
  /** One line under the heading. Anything longer belongs below the tool. */
  subhead?: string;
  /**
   * The tool itself, rendered directly after the heading and before any
   * explanatory copy.
   *
   * This is the ordering rule for the whole /tools/ section, held here so that
   * every tool gets it by passing a component in rather than by each page
   * remembering to put its own sections in the right order. Someone arriving
   * from a search for "sha256 file" wants the thing, not an introduction to
   * it; the prose still exists, and is still in the document, just below the
   * thing they came for.
   */
  tool?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="site-frame inner">
      <SiteHeader path={path} />

      <nav aria-label="Breadcrumb" className="crumbs">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          {tool && <><li><Link href="/tools">Tools</Link></li><li aria-hidden="true">/</li></>}
          {article && <><li><Link href="/blog">Blog</Link></li><li aria-hidden="true">/</li></>}
          <li aria-current="page" className="text-foreground">
            {breadcrumbName}
          </li>
        </ol>
      </nav>

      <main className={path === '/tools' || path === '/blog' ? 'index-page' : tool ? 'reading workspace' : 'reading'}>
        {/* Kept deliberately short: on a 390px screen every line here is a
            line between the visitor and the tool. The full explanation lives
            below it, where it is still indexed and still read by anyone who
            wants it. */}
        {title && (
          <section className="tool-heading">
            {tool && <LibraryIcon path={path} />}
            <div><h1>{title}</h1>{subhead && <p>{subhead}</p>}</div>
          </section>
        )}
        {tool}
        {children}
      </main>

      <SiteFooter />

      {faq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(faq)) }}
        />
      )}
      {article && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildArticleSchema(article, path)) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbName, path)),
        }}
      />
    </div>
  );
}

/** The end-of-page call to action, identical across content pages. */
export function ContentPageCta({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="continue">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
      <Link
        href="/"
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-200 hover:shadow-accent/40 hover:brightness-110 active:scale-[0.98]"
      >
        Start a session
      </Link>
    </section>
  );
}

/** FAQ block, rendered from the same entries that feed the JSON-LD. */
export function ContentPageFaq({ faq }: { faq: readonly FaqEntry[] }) {
  return (
    <section className="glass card p-5 sm:p-6">
      <h2 className="text-lg font-semibold">Frequently asked questions</h2>
      <dl className="mt-4 grid gap-5">
        {faq.map((item) => (
          <div key={item.q}>
            <dt className="text-sm font-medium">{item.q}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
