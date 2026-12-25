import type { Metadata } from 'next';
import Link from 'next/link';
import { BlogPostPage, Prose } from '@/components/BlogPost';
import { postBySlug } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';

const post = postBySlug('transfer-files-android-to-pc-without-usb')!;

export const metadata: Metadata = pageMetadata({
  path: `/blog/${post.slug}`,
  title: 'How to Transfer Files from Android to PC Without a USB Cable',
  description: post.description,
});

export default function Page() {
  return (
    <BlogPostPage post={post}>
      <Prose>
        <p>
          You do not need a USB cable to move photos, videos, documents or copied text from an
          Android phone to a Windows PC. The best method depends on one question: are both devices
          on the same local network, or are they somewhere else?
        </p>
        <p>
          For a quick transfer, a browser-based sharing tool is often the least complicated option.
          For repeated transfers on the same Wi-Fi network, a local-network app can be faster.
          Windows also has built-in options, although compatibility and setup vary.
        </p>
      </Prose>

      <Prose heading="Method 1: Use a browser and a short pairing code">
        <p>
          This is useful when you do not want to install an app on either device. Open
          <Link href="/"> MubiFiles </Link> on your Android phone and on your PC. Start a session
          on the device holding the file, then enter the six-digit code on the other device. You can
          also use the QR code to join without typing the code.
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Open the sharing page on both devices.</li>
          <li>On the sending device, choose Start a session.</li>
          <li>On the receiving device, enter the six-digit code or scan the QR code.</li>
          <li>Select the file or paste the text you want to send.</li>
          <li>Download the item on the other device before the session expires.</li>
        </ol>
        <p>
          The useful part is that the devices do not have to be on the same Wi-Fi network. The
          transfer is relayed through the service, so it can work when one device is on mobile data
          and the other is on home or office Wi-Fi. The trade-off is that the data travels through
          the service rather than staying entirely on your local network.
        </p>
        <p>
          MubiFiles currently supports files up to 1 GB each and 3 GB per session. Sessions close
          after inactivity and have a 24-hour maximum lifetime. Do not use a temporary transfer
          session as permanent storage.
        </p>
      </Prose>

      <Prose heading="Method 2: Use Quick Share">
        <p>
          Quick Share is worth trying when your Android phone and Windows PC support it. Install or
          open the official Windows Quick Share app, turn on the relevant sharing and visibility
          settings, then select the PC from the Android share sheet.
        </p>
        <p>
          The exact experience depends on your phone, Windows version, Bluetooth and Wi-Fi support,
          and the software available on both devices. If the PC does not appear, check that Quick
          Share is installed and open on Windows, both devices are discoverable to the intended
          contacts, and wireless connections are enabled.
        </p>
        <p>
          Quick Share is a good first choice for nearby devices when it is already supported. It is
          not the same thing as a browser transfer link: it relies on compatible devices and their
          nearby-sharing setup.
        </p>
      </Prose>

      <Prose heading="Method 3: Use LocalSend on the same Wi-Fi">
        <p>
          LocalSend is an option when you regularly move files between devices on the same local
          network and are comfortable installing an app on both. It is designed for local transfers,
          so the devices need to be able to discover and reach each other on that network.
        </p>
        <p>
          Open LocalSend on Android and Windows, keep both devices on the same Wi-Fi, choose the
          receiving device, and accept the incoming transfer. If discovery fails on a guest or
          office network, client isolation or firewall rules may be blocking communication between
          devices.
        </p>
        <p>
          For a large transfer on a reliable local network, a direct local transfer can avoid
          sending the file up to an internet service and downloading it again. It is not the right
          answer when the devices are on different networks.
        </p>
      </Prose>

      <Prose heading="Which method should you use?">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr>
                <th className="border-b p-2">Method</th>
                <th className="border-b p-2">Install needed?</th>
                <th className="border-b p-2">Same Wi-Fi?</th>
                <th className="border-b p-2">Best for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-b p-2">MubiFiles</td>
                <td className="border-b p-2">No</td>
                <td className="border-b p-2">No</td>
                <td className="border-b p-2">Quick transfers across networks</td>
              </tr>
              <tr>
                <td className="border-b p-2">Quick Share</td>
                <td className="border-b p-2">Windows app may be needed</td>
                <td className="border-b p-2">Nearby wireless connection</td>
                <td className="border-b p-2">Compatible Android and Windows devices</td>
              </tr>
              <tr>
                <td className="border-b p-2">LocalSend</td>
                <td className="border-b p-2">Yes, on both</td>
                <td className="border-b p-2">Usually yes</td>
                <td className="border-b p-2">Local-network transfers</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          There is no single winner for every situation. Choose Quick Share if it is already set up
          and both devices are compatible. Choose LocalSend for repeated transfers on a network you
          control. Choose a browser-based relay when you need to send something without installing
          software or when the devices are on different networks.
        </p>
      </Prose>

      <Prose heading="Why a transfer might fail">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>The devices cannot discover each other:</strong> check Wi-Fi, Bluetooth,
            visibility settings and whether the network isolates connected devices.
          </li>
          <li>
            <strong>The PC does not appear:</strong> open the Windows receiving app and check its
            firewall permissions.
          </li>
          <li>
            <strong>The file is too large:</strong> check the size limit of the method you chose.
            A service with a per-file limit will reject a larger file even if the session has space.
          </li>
          <li>
            <strong>The transfer stops:</strong> keep both devices awake, maintain a stable
            connection and avoid closing the receiving page before the download finishes.
          </li>
          <li>
            <strong>The photo or video looks smaller:</strong> check whether the app sends the
            original file or compresses media before transfer.
          </li>
        </ul>
      </Prose>

      <Prose heading="A note about privacy">
        <p>
          A local-network transfer and a server-relayed transfer have different privacy properties.
          With a local transfer, the file can remain on your network. With a relay, the file passes
          through the service provider's infrastructure, even if it is deleted later. Read the
          service's privacy policy and expiry rules before sending confidential documents.
        </p>
        <p>
          MubiFiles is designed for temporary transfers: no account is required, and session
          contents are deleted when the session closes. For highly sensitive files, consider
          encrypting them before sending and share the decryption password through a separate
          channel.
        </p>
      </Prose>

      <Prose heading="Frequently asked questions">
        <p><strong>Can I transfer files from Android to Windows without USB?</strong></p>
        <p>
          Yes. Quick Share, LocalSend and browser-based transfer tools can all move files without
          plugging in a cable. The right choice depends on device compatibility and network access.
        </p>
        <p><strong>Do both devices need to be on the same Wi-Fi?</strong></p>
        <p>
          Not always. LocalSend generally uses the local network. Quick Share uses nearby wireless
          connections. A relay-based browser tool can work across different networks as long as both
          devices have internet access.
        </p>
        <p><strong>Can I send a large video without losing quality?</strong></p>
        <p>
          Choose a method that sends the original file rather than compressing it. Check the
          individual file-size limit before starting; a transfer method cannot deliver a file larger
          than its stated limit.
        </p>
        <p><strong>Can I send files from Android to a PC using mobile data?</strong></p>
        <p>
          Yes, with a service that relays transfers over the internet. Both devices need an internet
          connection, but they do not need to share the same Wi-Fi network.
        </p>
      </Prose>

      <Prose heading="The short answer">
        <p>
          For nearby devices, try Quick Share first. For repeated transfers on your own Wi-Fi,
          LocalSend is a useful option. If you need a simple transfer that works across networks
          without installing an app, open <Link href="/">MubiFiles</Link> on both devices and pair
          them with a six-digit code. For more detail, see our guide to
          <Link href="/send-files-between-different-networks"> sending files between different
          networks</Link>.
        </p>
      </Prose>
    </BlogPostPage>
  );
}
