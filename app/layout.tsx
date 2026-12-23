import type { Metadata, Viewport } from 'next';
import { HOME_DESCRIPTION as DESCRIPTION, OG_IMAGE, SITE_URL } from '@/lib/seo';
import { ServiceWorker } from '@/components/ServiceWorker';
import { THEME_BACKGROUND } from '@/lib/theme';
import { themeBootstrapScript } from '@/lib/useTheme';
import '@fontsource-variable/inter/wght.css';
import './globals.css';

const TITLE = 'MubiFiles | Share files and text between devices';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'Mubifiles',
  keywords: [
    'file sharing',
    'send files phone to pc',
    'share text between devices',
    'no account file transfer',
    'QR file transfer',
  ],
  // Hardcoded to the clean homepage: the static export serves the same
  // document for /?code=123456, and those session URLs must never be treated
  // as separate pages.
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  // Merged in, not replacing anything. The SVG is listed first so browsers
  // that support it use the scalable mark; the .ico is the fallback and is
  // also what Windows and older browsers look for at the root. Removing
  // app/icon.svg was part of this: the Next file convention was serving its
  // own /icon.svg and would have shadowed the one in public/.
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  verification: {
    google: 'kEYztc7CjWwoB4GtD6Aos-eh-MtuVuNQtokdnfy-XkM',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Mubifiles',
    title: TITLE,
    description: DESCRIPTION,
    // Absolute rather than relative: some crawlers (WhatsApp notably) will not
    // resolve a relative og:image against the page URL.
    images: [OG_IMAGE],
  },
  twitter: {
    // With an image attached, `summary` renders a small thumbnail; the
    // full-bleed card needs summary_large_image.
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  /**
   * The only thing that can colour the canvas before the stylesheet resolves.
   *
   * Next emits its stylesheet as the third tag in the head and our inline
   * bootstrap script far below it — and a synchronous script that follows a
   * pending stylesheet is blocked until that stylesheet loads. So the script
   * cannot run before CSS, and nothing authored in CSS can help either: until
   * it resolves, the browser paints its own default canvas, which is white.
   * That is the frame between the dark splash and the dark app.
   *
   * This meta is parsed rather than computed, so the browser applies it
   * immediately and picks the canvas from the system preference. Declaring
   * both means the choice follows the user rather than being hardcoded.
   */
  colorScheme: 'light dark',

  // The same values the bootstrap script paints with, so the browser chrome
  // and the page cannot disagree about what colour the app is.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_BACKGROUND.light },
    { media: '(prefers-color-scheme: dark)', color: THEME_BACKGROUND.dark },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body>
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
