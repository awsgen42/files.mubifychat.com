import Link from 'next/link';
import { FAQ, buildFaqSchema } from '@/lib/faq';
import { webAppSchema } from '@/lib/seo';
import { TransferDemo } from './TransferDemo';
import { FileIcon, LinkIcon, SendIcon } from './Icons';

const steps = [
  { Icon: SendIcon, title: 'Start a session', body: 'Choose files or add text, then start a session to get a QR code and a six-digit code. You can also start with an empty session.' },
  { Icon: LinkIcon, title: 'Pair your devices', body: 'Scan the QR code with your other device or enter the six digits under Receive.' },
  { Icon: FileIcon, title: 'Share in either direction', body: 'Choose a file or paste text on either device. Save what you need before ending the session.' },
];

export function LandingContent() {
  return (
    <div className="guide">
      <section id="how-it-works">
        <h2>How it works</h2>
        <ol className="how-steps">
          {steps.map(({ Icon, title, body }) => (
            <li key={title}><Icon width={24} height={24} /><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
        <details className="walkthrough">
          <summary>See a transfer in action</summary>
          <TransferDemo />
        </details>
      </section>
      <section className="faqs">
        <h2>Frequently asked questions</h2>
        <div>
          {FAQ.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          <Link href="/snapdrop-alternative">Compare Snapdrop alternatives</Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(FAQ)) }} />
    </div>
  );
}
