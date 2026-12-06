import { ArrowRight, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { ActionLink, PageIntro, SiteCallout } from '../components/MarketingElements';
import { SafeImage } from '../components/SafeImage';
import { aris } from '../data/products';

type LegalGroupInfo = {
  name: string;
  icon: string;
  documents: [title: string, path: string][];
};

const company: LegalGroupInfo = {
  name: 'Rhumb Labs',
  icon: '/images/rhumb-labs-mark-2026.png',
  documents: [
    ['Company Legal', '/legal/company-legal'],
    ['Company Privacy', '/legal/company-privacy'],
  ],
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
    name: 'RhumbNav', icon: '/images/rhumbnav-app-icon.png',
    documents: [
      ['Privacy Policy', '/legal/rhumbnav/privacy-policy'],
      ['Terms of Use', '/legal/rhumbnav/terms-of-use'],
      ['Subscription & Refund Policy', '/legal/rhumbnav/subscription-refund-policy'],
      ['Aviation Disclaimer', '/legal/rhumbnav/aviation-disclaimer'],
      ['Third Party Notices', '/legal/rhumbnav/third-party-notices'],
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

export default function LegalPage() {
  return (
    <div>
      <TopBar />
      <main className="marketing-page">
        <PageIntro
          title="Legal Center"
          description="Find legal documents, privacy policies, terms, disclaimers, and notices for Rhumb Labs and its products."
        />
        <div className="marketing-band legal-groups">
          <section className="legal-product-list" aria-label="Products">
            {products.map(({ name, icon, documents }, index) => (
              <details className="legal-product" key={name} name="legal-product" open={index === 0}>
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
          <aside className="linear-card legal-group-company" aria-labelledby="legal-company-heading">
            <div className="legal-group-title">
              <SafeImage src={company.icon} alt="" width={38} height={38} />
              <h2 id="legal-company-heading">{company.name}</h2>
            </div>
            <LegalDocumentLinks documents={company.documents} />
          </aside>
        </div>
        <SiteCallout title="Account and data deletion" description="See how to delete your account in the app or request deletion by email.">
          <ActionLink to="/delete-account" icon={ArrowRight}>View instructions</ActionLink>
        </SiteCallout>
      </main>
      <Footer />
    </div>
  );
}
