import { Clock, Download } from 'lucide-react';
import { ActionLink, SiteCallout } from '../components/MarketingElements';
import { ProductPage } from '../components/ProductPresentation';
import { useLanguage } from '../context/LanguageContext';
import { aris } from '../data/products';

const downloadUrl = (() => {
  try {
    const url = new URL(import.meta.env.VITE_ARIS_DOWNLOAD_URL ?? '');
    if (url.protocol === 'https:' && url.pathname.toLowerCase().endsWith('.dmg')) return url.href;
  } catch {
    // Keep the pending state until a release URL is configured.
  }
  return null;
})();

function AppleDownload({ primary }: { primary: boolean }) {
  const variant = primary ? 'primary' : 'secondary';
  return downloadUrl ? (
    <ActionLink to={downloadUrl} variant={variant} icon={Download}>Download for Mac</ActionLink>
  ) : (
    <span className={`marketing-action marketing-action-${variant} aris-download-pending`}>
      <span>Mac download coming soon</span>
    </span>
  );
}

function PlatformActions() {
  const { language } = useLanguage();
  const platform = (navigator as Navigator & { userAgentData?: { platform: string } }).userAgentData?.platform
    || navigator.platform;
  // iPadOS can advertise the Mac platform when requesting desktop sites.
  const isMac = /mac/i.test(platform) && navigator.maxTouchPoints <= 1;
  const mac = <AppleDownload primary={isMac} />;
  const message = language === 'es'
    ? 'Hola, me gustaría que me avisaran cuando Aris esté disponible para Windows.'
    : 'Hi, please let me know when Aris is available for Windows.';
  const windows = (
    <ActionLink
      to={`mailto:support@rhumblabs.com?subject=Aris%20for%20Windows&body=${encodeURIComponent(message)}`}
      variant={isMac ? 'secondary' : 'primary'}
      icon={null}
    >
      Windows — coming soon · Notify me
    </ActionLink>
  );

  return isMac ? <>{mac}{windows}</> : <>{windows}{mac}</>;
}

const capabilities = [
  {
    title: 'Recording controls',
    description: 'Start, pause, resume, or finish from the window, the menu bar, or the panel you open with ⌃⌥⌘A. On supported macOS versions, Aris can alert you when a meeting seems to start. It never records automatically.',
  },
  {
    title: 'Transcripts with named voices',
    description: 'After the meeting, Aris transcribes on your Mac in Spanish or English. It separates voices so you can name each speaker. A copy of the audio goes in ~/Aris/Audios.',
  },
  {
    title: 'Import meetings',
    description: 'Import audio (.m4a, .mp3, .wav, and more) to get a transcript and minutes. Add minutes in Word, plain text, or Markdown and ask questions about them.',
  },
  {
    title: 'Organize meetings',
    description: 'Create folders and drag and drop meetings to move them. Rename or delete meetings and folders.',
  },
  {
    title: 'Get started',
    description: 'Follow the guided setup, revisit How it works, and switch between light and dark mode.',
  },
];

function ArisCapabilities() {
  return (
    <section className="marketing-band app-note" aria-labelledby="aris-capabilities-title">
      <h2 id="aris-capabilities-title">Everything Aris does</h2>
      <ul className="aris-capabilities">
        {capabilities.map(({ title, description }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
      <p>Let everyone know before you record. AI can make mistakes, so review the minutes.</p>
    </section>
  );
}

export default function ArisPage() {
  return (
    <ProductPage product={aris} heroActions={<PlatformActions />}>
      <ArisCapabilities />
      <SiteCallout id="download" title="Get Aris for Mac"
        description="Version 0.1.0 · Mac with Apple silicon (M1 or later) · macOS 13 or later · Interface in Spanish. macOS 14.2 or later is recommended to capture system audio without the screen-sharing indicator. Allow about 6 GB of free space for models. Minimum RAM to be confirmed.">
        {downloadUrl ? <AppleDownload primary /> : (
          <ActionLink to="mailto:support@rhumblabs.com?subject=Aris%20for%20Mac" variant="primary" icon={Clock}>
            Ask about the Mac release
          </ActionLink>
        )}
      </SiteCallout>
      <p className="marketing-band app-attribution">Mac and macOS are trademarks of Apple Inc.</p>
    </ProductPage>
  );
}
