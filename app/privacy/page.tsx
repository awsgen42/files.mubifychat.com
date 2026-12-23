import type { Metadata } from 'next';
import Link from 'next/link';
import { ContentPageShell } from '@/components/ContentPageShell';
import {
  ABUSE_EMAIL,
  IP_HANDLING,
  IP_HANDLING_DETAIL,
  CACHE_STORAGE,
  LOCAL_STORAGE_ITEMS,
  MAX_FILE_LABEL,
  MAX_SESSION_LABEL,
  SESSION_HARD_LIMIT_HOURS,
  SESSION_IDLE_MINUTES,
  SUBPROCESSORS,
} from '@/lib/policy';
import { OG_IMAGE, SITE_URL } from '@/lib/seo';

const PATH = '/privacy';
const TITLE = 'Privacy — Mubifiles';
const DESCRIPTION =
  'How MubiFiles handles browser transfers, what stays on your device, and when sessions and cloud uploads expire.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: 'article',
    url: `${SITE_URL}${PATH}`,
    siteName: 'Mubifiles',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function PrivacyPage() {
  return (
    <ContentPageShell breadcrumbName="Privacy" path={PATH}>
      <section className="glass card p-5 sm:p-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Website privacy policy</h1>
        <p className="mt-3">For the Android app, read the{' '}
          <Link className="text-accent underline underline-offset-4" href="/android/privacy">Android privacy policy</Link>.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          You can share files and text without an account. Cloud transfers use temporary storage.
          When you choose a direct transfer, the file travels between your devices over the local
          network. Both options use our servers to pair the devices.
        </p>
      </section>

      <section className="glass card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">What we store</h2>
        <ul className="mt-4 grid gap-3">
          {[
            {
              t: 'Cloud uploads.',
              d: `Cloudflare R2 stores the file, including any information embedded in it. Large files upload in parts so you can resume an interrupted transfer. Storage metadata can include the session code and a session identifier. The limits are ${MAX_FILE_LABEL} per file and ${MAX_SESSION_LABEL} per session.`,
            },
            {
              t: 'Session details and messages.',
              d: 'We keep the six-digit code, participant roles, timestamps, shared text and which device sent each item. Cloud file details include the name, size, file type, upload status and whether someone has claimed a one-time download.',
            },
          ].map((i) => (
            <li key={i.t} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                <strong className="font-medium text-foreground">{i.t}</strong> {i.d}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Each device gets an access token when it creates or joins a session. The session record
          contains a hash of the token. Your browser sends the token with requests, including in
          download links. Keep those links private.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          <strong className="font-medium text-foreground">Direct transfers.</strong>{' '}
          We keep the connection details the browsers exchange in the session record. The file
          itself travels directly between browsers. If a direct transfer fails and you choose
          to send via cloud, the cloud storage rules above apply.
        </p>
      </section>

      <section className="glass card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">How long we keep it</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Sessions normally expire after about {SESSION_IDLE_MINUTES} minutes of inactivity.
          An open, visible tab can keep the session active by checking for updates. A pending
          multipart upload extends the inactivity window to two hours, including when paused.
          Each session expires at most {SESSION_HARD_LIMIT_HOURS} hours after creation.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          When the server receives an <strong>End session</strong> request, it starts cancelling
          incomplete uploads and deleting the session record and cloud files. New sessions also
          schedule this cleanup for expiry. If your connection fails before the request arrives,
          the session can remain active until it expires.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          A one-time download becomes unavailable once claimed, even if the download is interrupted.
          Its cloud copy can remain until session cleanup. Ending a session cannot remove copies
          already saved by either device.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Deletion can take longer than access expiry. A backup cleanup job runs every 15 minutes.
          It checks completed files at least 10 minutes old and removes those without a session
          marker. For new sessions, that marker can remain until the session&rsquo;s{' '}
          {SESSION_HARD_LIMIT_HOURS}-hour limit. Unfinished parts rely on upload cancellation or
          storage cleanup rules.
        </p>
      </section>

      <section className="glass card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">IP addresses</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{IP_HANDLING}</p>
        {IP_HANDLING_DETAIL.map((paragraph) => (
          <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {paragraph}
          </p>
        ))}
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Hosting providers may also keep operational logs containing request details such as
          IP addresses, URLs and timestamps. Their log retention periods can differ from the
          session timers above.
        </p>
      </section>

      <section className="glass card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">What your browser stores</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Your browser uses local storage to remember your settings and progress. If you close the
          tab, some entries may remain after the server session expires.
        </p>
        <dl className="mt-4 grid gap-4">
          {LOCAL_STORAGE_ITEMS.map((item) => (
            <div key={item.key}>
              <dt className="font-mono text-sm font-medium">{item.key}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {item.what} {item.why}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {CACHE_STORAGE.what} {CACHE_STORAGE.why}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Clearing site data removes these local entries and the cache. Files you saved separately
          stay on your device.
        </p>
      </section>

      <section className="glass card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">What we do not do</h2>
        <ul className="mt-4 grid gap-3">
          {[
            'We do not require an account or use advertising, tracking cookies or visitor analytics on the transfer page.',
            'We do not sell the files or messages you send.',
            'We do not routinely review shared content. We may investigate a specific abuse report.',
          ].map((t) => (
            <li key={t} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <p className="text-sm leading-relaxed text-muted-foreground">{t}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="glass card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Who processes your data</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          These providers may process data outside your country.
        </p>
        <dl className="mt-4 grid gap-4">
          {SUBPROCESSORS.map((s) => (
            <div key={s.name}>
              <dt className="text-sm font-medium">{s.name}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.role}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="glass card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Access to your session</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Cloud transfers use HTTPS. They have no end-to-end encryption, so the service can read
          the content. Anyone with a valid code or pairing QR can join while the second device
          slot is open. Share the code only with your intended recipient.
        </p>
      </section>

      <section className="glass card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Removing a transfer</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          To remove shared content before it expires, choose <strong>End session</strong> while
          connected. For help with a specific file, see{' '}
          <Link
            href="/report"
            className="font-medium text-accent underline underline-offset-2 hover:opacity-80"
          >
            reporting abuse
          </Link>
          , which explains what we need in order to find it.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Mubifiles is not intended for children, and we have no way to verify anyone&rsquo;s age.
        </p>
      </section>

      <section className="glass card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Changes and contact</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          If how the service handles data changes, this page changes with it. Questions go to{' '}
          <a
            href={`mailto:${ABUSE_EMAIL}`}
            className="font-medium text-accent underline underline-offset-2 hover:opacity-80"
          >
            {ABUSE_EMAIL}
          </a>
          , which is the same address used for abuse reports.
        </p>
      </section>
    </ContentPageShell>
  );
}
