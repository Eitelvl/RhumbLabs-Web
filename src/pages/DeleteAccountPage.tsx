import { useEffect } from 'react';
import { ArrowLeft, ChevronRight, Mail, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { ActionLink, PageIntro } from '../components/MarketingElements';
import { SafeImage } from '../components/SafeImage';
import { useLanguage } from '../context/LanguageContext';
import { quadron } from '../data/products';

const apps = [
  { name: '¿Y ahora qué? / What Now?', icon: '/images/yahoraque-app-icon.png', path: '/yahoraque/delete-account' },
  { name: 'RhumbNav', icon: '/images/rhumbnav-app-icon.png', path: '/rhumbnav/delete-account' },
  { name: quadron.name, icon: quadron.icon, path: '/quadron/delete-account' },
  { name: 'Pogo', icon: '/images/pogo-app-icon.png', path: '/pogo/delete-account' },
  { name: 'Capta', icon: '/images/capta-app-icon.png', path: '/capta/delete-account' },
  { name: 'Rhumb ID', icon: '/images/rhumbid-app-icon.png', path: 'https://rhumb-id.web.app/delete-account' },
];

const email = 'support@rhumblabs.com';
const request = {
  en: {
    subject: 'Account and Data Deletion Request',
    body: 'I would like to request the deletion of my account and associated data.\n\nApp name:\nEmail associated with my account:',
  },
  es: {
    subject: 'Solicitud de eliminación de cuenta y datos',
    body: 'Quiero solicitar la eliminación de mi cuenta y los datos asociados.\n\nNombre de la app:\nCorreo asociado a mi cuenta:',
  },
};

export default function DeleteAccountPage() {
  const { language } = useLanguage();
  const { subject, body } = request[language];
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  useEffect(() => {
    document.title = language === 'es'
      ? 'Eliminación de cuenta y datos | Rhumb Labs'
      : 'Account & Data Deletion | Rhumb Labs';
  }, [language]);

  return (
    <div>
      <TopBar />
      <main className="marketing-page pb-10">
        <div className="max-w-6xl mx-auto">
          <div className="marketing-band pt-4">
            <ActionLink to="/contact" icon={ArrowLeft} variant="inline" className="marketing-back">
              Back to Contact
            </ActionLink>
          </div>
          <PageIntro
            title="Account and data deletion"
            description="Delete your Rhumb Labs app account in the app, or request deletion by email."
          />

          <div className="marketing-band grid gap-4 md:grid-cols-2">
            <section className="linear-card flex flex-col gap-4 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <Smartphone size={21} aria-hidden />
                <h2 className="text-2xl">Delete in the app</h2>
              </div>
              <dl className="space-y-4 text-sm leading-relaxed">
                <div>
                  <dt className="font-semibold">RhumbNav / Pogo</dt>
                  <dd className="text-text-secondary">Open Settings → Account &amp; Security → Delete Account, then confirm.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Capta</dt>
                  <dd className="text-text-secondary">Open Settings → Your Capta account → Delete my account, then verify your identity.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Rhumb ID</dt>
                  <dd className="text-text-secondary">Open Profile → Settings → Delete account, then verify your identity.</dd>
                </div>
              </dl>
            </section>

            <section className="linear-card flex flex-col gap-4 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <Mail size={21} aria-hidden />
                <h2 className="text-2xl">Request deletion by email</h2>
              </div>
              <p className="text-sm leading-relaxed">
                If you can’t access the app, email support@rhumblabs.com with the app name and the email address associated with your account.
              </p>
              <p className="text-sm leading-relaxed">Support will confirm when your account has been deleted.</p>
              <a className="marketing-action marketing-action-primary mt-auto" href={mailto}>
                <span>Open deletion request email</span>
                <Mail size={16} aria-hidden />
              </a>
            </section>
          </div>

          <section className="marketing-band mt-8" aria-labelledby="deletion-details">
            <h2 id="deletion-details" className="text-xl mb-2">What each app deletes and keeps</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {apps.map(({ name, icon, path }) => (
                <li key={name}>
                  <Link to={path} className="linear-card flex items-center gap-3 p-3 hover:bg-card-element">
                    <SafeImage src={icon} alt="" width={32} height={32} />
                    <span className="flex-1 font-semibold">{name}</span>
                    <ChevronRight size={17} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
