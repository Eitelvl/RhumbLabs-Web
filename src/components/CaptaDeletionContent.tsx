import { ArrowLeft, CheckCircle2, Clock, FileText, Mail, ShieldCheck, Smartphone } from 'lucide-react';
import type { Language } from '../context/LanguageContext';

const supportEmail = 'support@rhumblabs.com';

export const captaDeletionCopy = {
  en: {
    title: 'Account and data deletion for Capta',
    introduction: 'Delete your Capta account from the app or ask Rhumb Labs SpA (Chilean tax ID 78.415.842-K, domiciled in Santiago, Metropolitan Region, Chile) to delete the account and its associated data by email.',
    back: 'Back to Contact',
    how: 'How to request account and data deletion',
    inApp: 'Delete from the app',
    open: 'Open Capta and sign in.',
    settings: 'Go to',
    accountPath: 'Settings → Your Capta account',
    tap: 'Tap',
    deleteLabel: 'Delete my account',
    confirm: 'and confirm that you want to delete it. Account deletion is permanent.',
    verify: 'If you signed up by email, enter your Capta password and tap Delete my account again. If you use Google or Apple, sign in again with that provider.',
    inAppTiming: 'After you verify your identity, Capta deletes your account and starts removing the associated data.',
    email: 'Request deletion by email',
    emailIntroduction: 'Use this option if you can no longer access Capta.',
    sendTo: 'Send an email to',
    subjectLine: 'Use the subject',
    subject: 'Capta Account Deletion Request',
    accountEmail: 'Include the email address associated with your account. If you hid your email with Sign in with Apple, include your Apple relay address if you know it.',
    keepPrivate: 'Keep passwords, access codes and property records out of your request.',
    request: 'Request deletion by email',
    emailBody: 'I would like to delete my Capta account and associated data.\n\nEmail associated with my account: ',
    data: 'Data deletion and retention',
    deleted: 'What we delete',
    cloud: 'Your Capta account and its associated data in Firebase, including your broker profile and record of legal acceptance, are deleted.',
    local: 'Deleting from the app also removes that account’s listings and preferences from the phone you use to delete it.',
    retained: 'What may remain',
    records: 'We may keep a record of your request for as long as needed to process it, document completion and meet applicable legal obligations.',
    copies: 'Listings on other devices, exported files and shared copies are managed separately. An email request does not clear listings from your phone.',
    confirmation: 'Support will verify your account, respond within the applicable legal timeframe and confirm when deletion is complete.',
    subscription: 'Capta Premium subscription',
    renewal: 'If you have an active subscription, it stays active when you delete your Capta account. To stop future renewals, cancel it in the store where you subscribed.',
    appleCancellation: { label: 'App Store cancellation instructions', url: 'https://support.apple.com/en-us/118428' },
    googleCancellation: { label: 'Google Play cancellation instructions', url: 'https://support.google.com/googleplay/answer/7018481?hl=en' },
    subscriptionDeletion: 'To request deletion of subscription data managed in RevenueCat, send a separate request to',
    privacy: 'Read Capta’s privacy policy',
  },
  es: {
    title: 'Eliminación de cuenta y datos de Capta',
    introduction: 'Elimina tu cuenta de Capta desde la app o pide por correo a Rhumb Labs SpA (RUT 78.415.842-K, con domicilio en Santiago, Región Metropolitana, Chile) que elimine tu cuenta y los datos asociados.',
    back: 'Volver a Contacto',
    how: 'Cómo solicitar la eliminación de tu cuenta y datos',
    inApp: 'Eliminar desde la app',
    open: 'Abre Capta e inicia sesión.',
    settings: 'Entra en',
    accountPath: 'Configuración → Tu cuenta Capta',
    tap: 'Toca',
    deleteLabel: 'Eliminar mi cuenta',
    confirm: 'y confirma que quieres eliminarla. La eliminación es permanente.',
    verify: 'Si te registraste por correo, ingresa tu contraseña de Capta y vuelve a tocar Eliminar mi cuenta. Si usas Google o Apple, vuelve a iniciar sesión con el mismo proveedor.',
    inAppTiming: 'Después de que verifiques tu identidad, Capta elimina tu cuenta e inicia el borrado de los datos asociados.',
    email: 'Solicitar eliminación por correo',
    emailIntroduction: 'Usa esta opción si ya no puedes acceder a Capta.',
    sendTo: 'Escribe a',
    subjectLine: 'Usa el asunto',
    subject: 'Solicitud de eliminación de cuenta Capta',
    accountEmail: 'Incluye el correo asociado a tu cuenta. Si usaste Iniciar sesión con Apple y ocultaste tu correo, indica la dirección de retransmisión de Apple si la conoces.',
    keepPrivate: 'Evita adjuntar contraseñas, códigos de acceso o fichas de propiedades.',
    request: 'Redactar solicitud de eliminación',
    emailBody: 'Quiero eliminar mi cuenta de Capta y sus datos asociados.\n\nCorreo asociado a mi cuenta: ',
    data: 'Eliminación y conservación de datos',
    deleted: 'Datos que se eliminan',
    cloud: 'Se eliminan tu cuenta de Capta y sus datos asociados en Firebase, incluidos tu perfil de corredor y la constancia de aceptación de los documentos legales.',
    local: 'Al eliminar desde la app también se borran las captaciones y preferencias de esa cuenta en el teléfono desde el que haces el trámite.',
    retained: 'Datos que pueden conservarse',
    records: 'Podemos conservar el registro de la solicitud durante el tiempo necesario para tramitarla, acreditar su cumplimiento y atender las obligaciones legales aplicables.',
    copies: 'Las captaciones de otros dispositivos, los archivos exportados y las copias compartidas se gestionan por separado. Una solicitud por correo no borra las captaciones de tu teléfono.',
    confirmation: 'Soporte verificará tu cuenta, responderá dentro del plazo legal aplicable y te confirmará cuando termine el borrado.',
    subscription: 'Suscripción Capta Premium',
    renewal: 'Si tienes una suscripción activa, seguirá activa al eliminar tu cuenta de Capta. Para evitar futuras renovaciones, cancélala en la tienda donde la contrataste.',
    appleCancellation: { label: 'Instrucciones de cancelación en App Store', url: 'https://support.apple.com/es-cl/118428' },
    googleCancellation: { label: 'Instrucciones de cancelación en Google Play', url: 'https://support.google.com/googleplay/answer/7018481?hl=es-419' },
    subscriptionDeletion: 'Para pedir que se eliminen los datos de suscripción administrados en RevenueCat, envía una solicitud por separado a',
    privacy: 'Ver la política de privacidad de Capta',
  },
};

export function CaptaDeletionContent({ language }: { language: Language }) {
  const copy = captaDeletionCopy[language];
  const mailto = `mailto:${supportEmail}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(copy.emailBody)}`;

  return (
    <article className="capta-deletion" lang={language} data-i18n-ignore>
      <a className="capta-deletion-back" href="/contact"><ArrowLeft size={16} aria-hidden />{copy.back}</a>
      <div className="capta-deletion-intro">
        <h1>{copy.title}</h1>
        <p>{copy.introduction}</p>
      </div>

      <section className="capta-deletion-methods">
        <h2><ShieldCheck size={24} aria-hidden />{copy.how}</h2>
        <div className="capta-deletion-grid">
          <section className="capta-deletion-card">
            <span className="capta-deletion-icon"><Smartphone size={22} aria-hidden /></span>
            <h3>{copy.inApp}</h3>
            <ol>
              <li>{copy.open}</li>
              <li>{copy.settings} <strong>{copy.accountPath}</strong>.</li>
              <li>{copy.tap} <strong>{copy.deleteLabel}</strong> {copy.confirm}</li>
              <li>{copy.verify}</li>
            </ol>
            <p className="capta-deletion-note">{copy.inAppTiming}</p>
          </section>
          <section className="capta-deletion-card">
            <span className="capta-deletion-icon"><Mail size={22} aria-hidden /></span>
            <h3>{copy.email}</h3>
            <p>{copy.emailIntroduction}</p>
            <ol>
              <li>{copy.sendTo} <strong>{supportEmail}</strong>.</li>
              <li>{copy.subjectLine} <strong>{copy.subject}</strong>.</li>
              <li>{copy.accountEmail}</li>
            </ol>
            <p>{copy.keepPrivate}</p>
            <a className="capta-deletion-request" href={mailto}><Mail size={16} aria-hidden />{copy.request}</a>
          </section>
        </div>
      </section>

      <section className="capta-deletion-card capta-deletion-data">
        <h2><FileText size={24} aria-hidden />{copy.data}</h2>
        <div className="capta-deletion-grid">
          <div>
            <h3><CheckCircle2 size={19} aria-hidden />{copy.deleted}</h3>
            <ul><li>{copy.cloud}</li><li>{copy.local}</li></ul>
          </div>
          <div>
            <h3><Clock size={19} aria-hidden />{copy.retained}</h3>
            <ul><li>{copy.records}</li><li>{copy.copies}</li></ul>
          </div>
        </div>
        <section>
          <h3>{copy.subscription}</h3>
          <ul>
            <li>{copy.renewal}</li>
            <li>
              <a className="underline" href={copy.appleCancellation.url}>{copy.appleCancellation.label}</a>
              {' · '}
              <a className="underline" href={copy.googleCancellation.url}>{copy.googleCancellation.label}</a>
            </li>
            <li>{copy.subscriptionDeletion} <a className="underline" href={`mailto:${supportEmail}`}>{supportEmail}</a>.</li>
          </ul>
        </section>
        <p className="capta-deletion-note">{copy.confirmation}</p>
        <a className="capta-deletion-privacy" href="/legal/capta/privacy-policy">{copy.privacy}</a>
      </section>
    </article>
  );
}
