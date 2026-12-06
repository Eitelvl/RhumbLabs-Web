import { ArrowRight, ChevronRight, FileText } from 'lucide-react';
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

function LegalGroup({ name, icon, documents, isCompany = false }: LegalGroupInfo & { isCompany?: boolean }) {
  return (
    <section className={`linear-card legal-group${isCompany ? ' legal-group-company' : ''}`}>
      <header>
        <SafeImage className={isCompany ? 'legal-group-icon-inset' : ''} src={icon} alt="" width={41} height={41} />
        <h2>{name}</h2>
      </header>
      <ul>
        {documents.map(([title, to]) => (
          <li key={to}>
            <Link to={to}><FileText size={17} aria-hidden /><span>{title}</span><ChevronRight size={17} aria-hidden /></Link>
          </li>
        ))}
      </ul>
    </section>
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
          {products.map(product => <LegalGroup key={product.name} {...product} />)}
          <LegalGroup {...company} isCompany />
        </div>
        <SiteCallout title="Account and data deletion" description="See how to delete your account in the app or request deletion by email.">
          <ActionLink to="/delete-account" icon={ArrowRight}>View instructions</ActionLink>
        </SiteCallout>
      </main>
      <Footer />
    </div>
  );
}
