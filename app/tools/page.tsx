import type { Metadata } from 'next';
import { ToolDirectory } from '@/components/ToolDirectory';
import { ContentPageCta, ContentPageShell } from '@/components/ContentPageShell';
import { pageMetadata } from '@/lib/seo';
import { TOOLS_INDEX_DESCRIPTION, TOOLS_INDEX_TITLE } from '@/lib/tools';

const PATH = '/tools';

export const metadata: Metadata = pageMetadata({ path: PATH, title: TOOLS_INDEX_TITLE, description: TOOLS_INDEX_DESCRIPTION, type: 'website' });

/* No FAQ on this page, so no FAQPage schema is emitted — the shell only
   attaches one when it is given entries, which is what keeps the schema
   describing what a page actually shows. */
export default function ToolsPage() {
  return (
    <ContentPageShell breadcrumbName="Tools" path={PATH}>
      <ToolDirectory />
      <ContentPageCta
        heading="Or send a file to another device"
        body="Mubifiles moves files and text between two devices with a six-digit code. No account, nothing to install."
      />
    </ContentPageShell>
  );
}
