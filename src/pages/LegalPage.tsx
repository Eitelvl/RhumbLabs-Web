import { ArrowRight, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import type { SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { ActionLink, PageIntro, SiteCallout } from '../components/MarketingElements';
import { SafeImage } from '../components/SafeImage';
import { aris, quadron } from '../data/products';

type LegalGroupInfo = {
  name: string;
  icon: string;
  documents: [title: string, path: string][];
};

const products: LegalGroupInfo[] = [
  {
    name: aris.name, icon: aris.icon,
    documents: [
      ['Privacy Policy', '/legal/aris/privacy-policy'],
      ['Terms of Use', '/legal/aris/terms-of-use'],
      ['Third Party Notices', '/legal/aris/third-party-notices'],
    ],
  },
  {
    name: 'Capta', icon: '/images/capta-app-icon.png',
    documents: [
      ['Privacy Policy', '/legal/capta/privacy-policy'],
      ['Terms of Use', '/legal/capta/terms-of-use'],
      ['Subscription & Refund Policy', '/legal/capta/subscription-refund-policy'],
    ],
  },
  {
    name: 'Pogo', icon: '/images/pogo-app-icon.png',
    documents: [
      ['Privacy Policy', '/legal/pogo/privacy-policy'],
      ['Terms of Use', '/legal/pogo/terms-of-use'],
    ],
  },
  {
    name: quadron.name, icon: quadron.icon,
    documents: [
      ['Privacy Policy', '/legal/quadron/privacy-policy'],
      ['Terms of Use', '/legal/quadron/terms-of-use'],
      ['Subscription and Refund Policy', '/legal/quadron/subscription-refund-policy'],
      ['Delete Account', '/quadron/delete-account'],
    ],
  },
  {
    name: 'Rhumb ID', icon: '/images/rhumbid-app-icon.png',
    documents: [
      ['Privacy Policy', '/legal/rhumbid/privacy-policy'],
      ['Terms of Use', '/legal/rhumbid/terms-of-use'],
      ['Subscription & Refund Policy', '/legal/rhumbid/subscription-refund-policy'],
    ],
  },
  {
    name: 'RhumbNav', icon: '/images/rhumbnav-app-icon.png',
    documents: [
      ['Privacy Policy', '/legal/rhumbnav/privacy-policy'],
      ['Terms of Use', '/legal/rhumbnav/terms-of-use'],
      ['Subscription & Refund Policy', '/legal/rhumbnav/subscription-refund-policy'],
      ['Aviation Disclaimer', '/legal/rhumbnav/aviation-disclaimer'],
      ['Third Party Notices', '/legal/rhumbnav/third-party-notices'],
    ],
  },
  {
    name: '¿Y ahora qué?', icon: '/images/yahoraque-app-icon.png',
    documents: [
      ['Privacy Policy', '/legal/yahoraque/privacy-policy'],
      ['Terms of Use', '/legal/yahoraque/terms-of-use'],
      ['Account Deletion', '/yahoraque/delete-account'],
    ],
  },
];

function LegalDocumentLinks({ documents }: Pick<LegalGroupInfo, 'documents'>) {
  return (
    <ul className="legal-document-links">
      {documents.map(([title, to]) => (
        <li key={to}>
          <Link to={to}><FileText size={17} aria-hidden /><span>{title}</span><ChevronRight size={17} aria-hidden /></Link>
        </li>
      ))}
    </ul>
  );
}

async function revealLegalProduct({ currentTarget: product }: SyntheticEvent<HTMLDetailsElement>) {
  if (!product.open || !product.parentElement) return;

  // A different card can still be collapsing as this one opens.
  const animations = product.parentElement.getAnimations({ subtree: true });
  await Promise.allSettled(animations.map(animation => animation.finished));
  if (!product.isConnected || !product.open) return;

  const { top, bottom, height } = product.getBoundingClientRect();
  const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
  const viewportBottom = window.innerHeight;
  if (top >= headerBottom && bottom <= viewportBottom) return;

  const remainingSpace = viewportBottom - headerBottom - height;
  const gap = remainingSpace < 0 ? 12 : Math.min(12, remainingSpace);
  const scrollOffset = remainingSpace < 0 || top < headerBottom
    ? top - headerBottom - gap
    : bottom - viewportBottom + gap;

  window.scrollBy({
    top: scrollOffset,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}

export default function LegalPage() {
  return (
    <div>
      <TopBar />
      <main className="marketing-page">
        <PageIntro
          title="Legal Center"
          description="Find legal documents, privacy policies, terms, disclaimers, and notices for Rhumb Labs and its products."
        />
        <section className="marketing-band legal-product-list" aria-label="Products">
          {products.map(({ name, icon, documents }) => (
            <details className="linear-card legal-product" key={name} name="legal-product" onToggle={revealLegalProduct}>
              <summary className="legal-product-toggle">
                <span className="legal-group-title">
                  <SafeImage src={icon} alt="" width={38} height={38} />
                  <span>{name}</span>
                </span>
                <span className="legal-product-count">{documents.length} <span>documents</span></span>
                <ChevronDown size={17} aria-hidden />
              </summary>
              <LegalDocumentLinks documents={documents} />
            </details>
          ))}
        </section>
        <SiteCallout title="Account and data deletion" description="See how to delete your account in the app or request deletion by email.">
          <ActionLink to="/delete-account" icon={ArrowRight}>View instructions</ActionLink>
        </SiteCallout>
      </main>
      <Footer />
    </div>
  );
}
