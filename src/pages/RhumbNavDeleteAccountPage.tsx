import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Mail, ShieldCheck, Smartphone } from 'lucide-react';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

const supportEmail = 'support@rhumblabs.com';

const deletionCopy = {
  en: {
    title: 'Account & Data Deletion for RhumbNav',
    updated: 'Last Updated: 25/12/2026',
    introduction: 'Learn how to delete your RhumbNav account and associated data, or send a request to Rhumb Labs SpA.',
    back: 'Back to Contact',
    how: 'How to Request Account & Data Deletion',
    inApp: 'Option 1: In-App Deletion',
    appSteps: [
      'Open RhumbNav on your device and sign in.',
      'Open Settings and tap Delete Account.',
      'To save a copy before deleting, select “Export my data first.” It exports your logbook as a CSV file and aircraft in RhumbNav format. This export requires Premium once Premium is available.',
      'Confirm the deletion. Your account and its data are deleted immediately and permanently. They cannot be recovered from a backup.',
    ],
    emailRequest: 'Option 2: Email Deletion Request',
    emailIntroduction: 'If you no longer have the app, cannot sign in, or do not have Premium, you can request a copy of your data or ask us to delete your account by emailing',
    freeRequest: 'Requests are free of charge. Include the email address associated with your RhumbNav account and say whether you want a copy of your data or account deletion. We respond within 30 days of receipt, or sooner if required by law.',
    subject: 'RhumbNav Account or Data Request',
    body: 'Hello Rhumb Labs,\n\nI would like to request a copy of my data or deletion of my RhumbNav account.\n\nRequest: \nEmail associated with my account: ',
    emailAction: 'Send a Request by Email',
    data: 'Data Handling, Erasure & Retention Policy',
    cloud: 'In the cloud',
    cloudData: 'In-app deletion removes your account from Firebase Authentication and its associated data from Cloud Firestore.',
    device: 'On your device',
    deviceData: 'RhumbNav removes your logbook, pilot profile, licenses, aircraft, plans, custom waypoints, checklists, and account settings from the device you use to delete the account. Downloaded maps and country packages stay on that device as non-personal data.',
    subscription: 'Google Play and App Store Subscriptions',
    renewal: 'Deleting your account does not cancel a Google Play or App Store subscription. To stop future renewals, cancel it in the subscription settings of the store where you purchased it.',
    subscriptionPolicy: 'Read the Subscription and Refund Policy',
    privacy: 'Read the Privacy Policy for details on separately retained records',
  },
  es: {
    title: 'Eliminación de cuenta y datos de RhumbNav',
    updated: 'Última actualización: 25/12/2026',
    introduction: 'Consulta cómo eliminar tu cuenta de RhumbNav y sus datos asociados o envía una solicitud a Rhumb Labs SpA.',
    back: 'Volver a Contacto',
    how: 'Cómo solicitar la eliminación de tu cuenta y datos',
    inApp: 'Opción 1: Eliminar desde la app',
    appSteps: [
      'Abre RhumbNav en tu dispositivo e inicia sesión.',
      'Abre Ajustes y toca Eliminar cuenta.',
      'Para guardar una copia antes de eliminar la cuenta, elige «Exportar mis datos primero». Se exporta tu bitácora en CSV y tus aeronaves en formato RhumbNav. Esta exportación requiere Premium una vez que esté disponible.',
      'Confirma el borrado. La eliminación de la cuenta y sus datos es inmediata y definitiva. No se pueden recuperar de una copia de seguridad.',
    ],
    emailRequest: 'Opción 2: Solicitar la eliminación por correo',
    emailIntroduction: 'Si ya no tienes la app, no puedes iniciar sesión o no tienes Premium, puedes pedir una copia de tus datos o la eliminación de tu cuenta escribiendo a',
    freeRequest: 'Las solicitudes son gratuitas. Incluye el correo asociado a tu cuenta de RhumbNav e indica si quieres una copia de tus datos o eliminar la cuenta. Respondemos dentro de 30 días desde la recepción, o antes si lo exige la ley.',
    subject: 'Solicitud sobre mi cuenta o datos de RhumbNav',
    body: 'Hola, Rhumb Labs:\n\nQuiero solicitar una copia de mis datos o eliminar mi cuenta de RhumbNav.\n\nSolicitud: \nCorreo asociado a mi cuenta: ',
    emailAction: 'Enviar una solicitud por correo',
    data: 'Tratamiento, eliminación y conservación de datos',
    cloud: 'En la nube',
    cloudData: 'El borrado desde la app elimina tu cuenta de Firebase Authentication y sus datos asociados de Cloud Firestore.',
    device: 'En tu dispositivo',
    deviceData: 'RhumbNav borra la bitácora, el perfil de piloto, las licencias, las aeronaves, los planes, los puntos propios, las listas de chequeo y los ajustes de la cuenta en el dispositivo desde el que haces el trámite. Los mapas y paquetes de país descargados se conservan en ese dispositivo como datos no personales.',
    subscription: 'Suscripciones de Google Play y App Store',
    renewal: 'Eliminar tu cuenta no cancela una suscripción de Google Play o App Store. Para detener futuras renovaciones, cancélala en la configuración de suscripciones de la tienda donde la contrataste.',
    subscriptionPolicy: 'Ver la Política de suscripción y reembolso',
    privacy: 'Ver en la Política de privacidad qué registros se conservan por separado',
  },
};

export default function RhumbNavDeleteAccountPage() {
  const { language } = useLanguage();
  const copy = deletionCopy[language];
  const mailto = `mailto:${supportEmail}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(copy.body)}`;

  useEffect(() => {
    document.title = `${copy.title} | Rhumb Labs`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', copy.introduction);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = copy.introduction;
      document.head.appendChild(meta);
    }
  }, [copy]);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1 pt-32 pb-32 px-6" lang={language} data-i18n-ignore>
        <div className="max-w-4xl mx-auto">
          <Link to="/contact" className="inline-flex items-center text-text-secondary hover:text-text-primary transition-colors text-sm font-medium mb-10 group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" aria-hidden />
            {copy.back}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6 text-text-primary">
              {copy.title}
            </h1>
            <p className="text-sm text-text-secondary mb-3">{copy.updated}</p>
            <p className="text-lg md:text-xl text-text-secondary font-light max-w-2xl leading-relaxed">
              {copy.introduction}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="space-y-12"
          >
            <section className="space-y-6">
              <h2 className="text-2xl font-semibold text-text-primary flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" aria-hidden />
                {copy.how}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="linear-card p-6 md:p-8 rounded-3xl bg-bg-primary border border-card-border shadow-[0_10px_30px_var(--shadow-subtle)]">
                  <div className="inline-flex p-3 mb-6 bg-card-element border-2 border-card-border text-text-primary">
                    <Smartphone className="w-6 h-6" aria-hidden />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary mb-3">{copy.inApp}</h3>
                  <ol className="list-decimal pl-5 space-y-3 text-sm text-text-secondary leading-relaxed">
                    {copy.appSteps.map(step => <li key={step}>{step}</li>)}
                  </ol>
                </section>

                <section className="linear-card p-6 md:p-8 rounded-3xl bg-bg-primary border border-card-border flex flex-col shadow-[0_10px_30px_var(--shadow-subtle)]">
                  <div className="inline-flex self-start p-3 mb-6 bg-card-element border-2 border-card-border text-text-primary">
                    <Mail className="w-6 h-6" aria-hidden />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary mb-3">{copy.emailRequest}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-3">
                    {copy.emailIntroduction} <a href={`mailto:${supportEmail}`} className="underline">{supportEmail}</a>.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-6">{copy.freeRequest}</p>
                  <a href={mailto} className="linear-button-primary mt-auto w-full min-h-12 px-3 flex items-center justify-center gap-2 text-sm font-medium rounded-xl">
                    <Mail className="w-4 h-4 shrink-0" aria-hidden />
                    {copy.emailAction}
                  </a>
                </section>
              </div>
            </section>

            <section className="linear-card p-8 md:p-10 rounded-3xl bg-bg-primary border border-card-border space-y-6">
              <h2 className="text-2xl font-semibold text-text-primary flex items-center gap-3">
                <FileText className="w-6 h-6 shrink-0" aria-hidden />
                {copy.data}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-text-primary mb-2">{copy.cloud}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{copy.cloudData}</p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-text-primary mb-2">{copy.device}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{copy.deviceData}</p>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-medium text-text-primary mb-2">{copy.subscription}</h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-2">{copy.renewal}</p>
                <Link to="/legal/rhumbnav/subscription-refund-policy" className="text-sm underline">{copy.subscriptionPolicy}</Link>
              </div>
              <Link to="/legal/rhumbnav/privacy-policy" className="block text-sm underline">{copy.privacy}</Link>
            </section>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
