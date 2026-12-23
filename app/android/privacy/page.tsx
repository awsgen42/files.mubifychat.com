import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { LibraryIcon } from '@/components/LibraryIcon';
import { SiteHeader } from '@/components/SiteHeader';
import { buildBreadcrumbSchema, pageMetadata } from '@/lib/seo';

const path = '/android/privacy';

export const metadata = pageMetadata({
  path,
  title: 'MubiFiles for Android · Privacy Policy',
  description:
    'How MubiFiles for Android shares files directly between phones, which permissions it uses, how to delete local data and how to contact MubiLabs.',
});

export default function AndroidPrivacyPage() {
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
          <li aria-current="page" className="text-foreground">
            Android privacy
          </li>
        </ol>
      </nav>

      <main className="policy">
        <section className="policy-lead">
          <LibraryIcon path="/tools" />
          <p className="mb-2 text-sm font-medium text-muted-foreground">MubiLabs · Android · Version 0.20.2</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">MubiFiles Privacy Policy</h1>
          <p className="mt-3 leading-relaxed">MubiFiles shares files directly between nearby Android phones. You do not need an account. MubiLabs does not run a transfer server, receive your transfers or use advertising or analytics services in the app.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            This policy covers the Android app. For transfers made in your browser, see the{' '}
            <Link href="/privacy" className="underline underline-offset-4">website privacy policy</Link>.
          </p>
        </section>
        <div className="policy-body">
          <nav aria-label="On this page">
            <h2>On this page</h2>
            <a href="#connecting-phones">Connecting phones</a>
            <a href="#what-the-other-phone-receives">What the other phone receives</a>
            <a href="#other-apps-and-services">Other apps and services</a>
            <a href="#storage-and-deletion">Storage and deletion</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="policy-text">
            <section id="connecting-phones">
              <h2 className="text-xl font-semibold tracking-tight">Connecting phones</h2>
              <p className="mt-3 leading-relaxed">
                MubiFiles uses Wi-Fi and network information to find and connect phones. Android can make device or network names visible nearby. Android 13 and later use Nearby devices permission. Earlier versions can require location permission for Wi-Fi discovery. MubiFiles does not use this access to determine your physical location.
              </p>
              <p className="mt-3 leading-relaxed">
                The camera reads the other phone’s QR code on your device. MubiFiles does not save camera frames. The invitation contains temporary Wi-Fi credentials, a local address, session secrets and a certificate fingerprint. Only show it to the intended sender. Compare the six digits on both phones before approving. MubiFiles checks the receiver’s certificate against the invitation and encrypts transfers directly between the phones with TLS.
              </p>
            </section>
            <section id="what-the-other-phone-receives">
              <h2 className="text-xl font-semibold tracking-tight">What the other phone receives</h2>
              <p className="mt-3 leading-relaxed">
                You choose files through Android, a sharing app or the file browser. You can allow MubiFiles to browse photos, videos or audio in its own gallery. On Android 14 and later you can limit photo and video access to selected items. You can also choose individual files with Android. It reads file information and content to show previews, prepare transfers and check integrity.
              </p>
              <p className="mt-3 leading-relaxed">
                When you offer a transfer, the other phone can see file names, sizes and transfer details before accepting. These details can include identifiers, checksums and resume positions. Accepted files can contain personal information and embedded metadata, including photo locations. Only send content you have permission to share. The recipient controls any copies they keep.
              </p>
              <p className="mt-3 leading-relaxed">
                Phone Clone can also send contact cards and a checklist of apps you choose. Contact cards can include names, phone numbers and other fields in a selected vCard. The checklist can contain app names and package identifiers.
              </p>
            </section>
            <section id="other-apps-and-services">
              <h2 className="text-xl font-semibold tracking-tight">Other apps and services</h2>
              <p className="mt-3 leading-relaxed">
                If you import contacts, the selected contacts app can read the card. Opening a checklist entry in Google Play sends an app name or package identifier to Google Play. File providers you choose can read or write selected files. Providers and contacts apps may sync with an online account under their own privacy policies.
              </p>
              <p className="mt-3 leading-relaxed">
                Transfer notifications can show progress and status. An optional device report includes app and Android versions, connectivity and permission status and test summaries. MubiFiles saves it only to the destination you choose. It is not sent automatically to MubiLabs.
              </p>
            </section>
            <section id="storage-and-deletion">
              <h2 className="text-xl font-semibold tracking-tight">Storage and deletion</h2>
              <p className="mt-3 leading-relaxed">
                Received files stay in the app’s private Inbox until you remove them or erase app data. Use Save a copy before removing a file you want to keep. Preferences and checklist progress stay on the phone until changed or erased.
              </p>
              <p className="mt-3 leading-relaxed">
                Transfer history is on by default. It stores names, sizes, dates, direction, identifiers and outcomes on the phone. Turn off Keep transfer history in Transfers under History settings to stop new records. Clear history removes existing records separately from Inbox files and pending transfers.
              </p>
              <p className="mt-3 leading-relaxed">
                Queued or interrupted transfers can leave partial files, prepared contact cards or checklists, source references, checksums and progress records in private storage. Recovery expires after 24 hours without a refresh. Android may delay cleanup. Discard a pending transfer to remove its recovery data.
              </p>
              <p className="mt-3 leading-relaxed">
                In direct preview and development builds, Browse phone storage is optional. On Android 11 and later it opens All files access in Android settings. Android gives broad read and write access to shared storage. The file browser uses this to list folders, preview files and read items you choose to send. It does not edit or delete your originals. Turn it off under Special app access in Android settings. Android 8 and 9 use storage read permission. Google Play builds and Android 10 use the Android folder picker instead.
              </p>
              <p className="mt-3 leading-relaxed">
                In Files, Allow folder access lets MubiFiles remember read access to a folder you choose. Use Forget folder to remove that saved access. Open folder and Choose files are for one-time use. You can revoke media permissions in Android settings. Clearing app storage or uninstalling removes local app data. This cannot recall sent files or delete saved copies, imported contacts or reports outside MubiFiles. Manage those copies with the recipient or the app or service that holds them.
              </p>
            </section>
            <section id="contact">
              <h2 className="text-xl font-semibold tracking-tight">Contact</h2>
              <p className="mt-3 leading-relaxed">
                For privacy questions or deletion help, email <a href="mailto:awsgen42@gmail.com" className="break-words font-medium underline underline-offset-4">awsgen42@gmail.com</a>. Please leave out private files, QR codes and connection credentials.
              </p>
              <p className="mt-3 leading-relaxed">
                If you email MubiLabs, we receive your email address and the information you include in the message. You can use the same address to ask us to delete your correspondence.
              </p>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbSchema('Android privacy', path)),
        }}
      />
    </div>
  );
}
