/**
 * Sitemap editorial metadata. Keep this list in sync with public routes.
 */
export const SITE_URL = 'https://www.mubifiles.com';
export const MIN_URLS = 6;

export interface RouteMeta {
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: number;
}

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': { changefreq: 'weekly', priority: 1.0 },
  '/snapdrop-alternative/': { changefreq: 'monthly', priority: 0.8 },
  '/send-files-between-different-networks/': { changefreq: 'monthly', priority: 0.8 },
  '/tools/': { changefreq: 'monthly', priority: 0.7 },
  '/tools/checksum/': { changefreq: 'monthly', priority: 0.7 },
  '/tools/qr/': { changefreq: 'monthly', priority: 0.7 },
  '/tools/image-compress/': { changefreq: 'monthly', priority: 0.7 },
  '/tools/video-frames/': { changefreq: 'monthly', priority: 0.7 },
  '/tools/split-file/': { changefreq: 'monthly', priority: 0.7 },
  '/tools/stylish-name/': { changefreq: 'monthly', priority: 0.7 },
  '/tools/instagram-data-download-viewer/': { changefreq: 'monthly', priority: 0.7 },
  '/blog/': { changefreq: 'weekly', priority: 0.7 },
  '/blog/how-to-open-a-001-file/': { changefreq: 'yearly', priority: 0.6 },
  '/blog/send-a-file-too-big-for-email/': { changefreq: 'yearly', priority: 0.6 },
  '/blog/verify-a-download-with-sha256/': { changefreq: 'yearly', priority: 0.6 },
  '/blog/extract-frames-from-video-without-uploading/': { changefreq: 'yearly', priority: 0.6 },
  '/blog/the-risk-of-uploading-files-to-online-tools/': { changefreq: 'yearly', priority: 0.6 },
  '/blog/transfer-files-android-to-pc-without-usb/': { changefreq: 'yearly', priority: 0.7 },
  '/report/': { changefreq: 'yearly', priority: 0.3 },
  '/android/privacy/': { changefreq: 'monthly', priority: 0.3 },
  '/privacy/': { changefreq: 'yearly', priority: 0.3 },
  '/terms/': { changefreq: 'yearly', priority: 0.3 },
};

export const DEFAULT_META: RouteMeta = { changefreq: 'monthly', priority: 0.5 };
export const EXCLUDED_ROUTES = new Set(['/404/', '/_not-found/']);
