import type { Language } from '../context/LanguageContext';
import type { Product } from './products';

export type ProductMetadata = { title: string; summary: string; socialImage?: string };

export const productMetadata = {
  '/capta': {
    en: {
      title: 'Capta — Property listings for real estate agents | Rhumb Labs',
      summary: 'Record property details on site, check what’s missing, and share listings as PDFs or editable text.',
      socialImage: 'https://www.rhumblabs.com/images/capta/social-card-v1.png',
    },
    es: {
      title: 'Capta — Fichas inmobiliarias | Rhumb Labs',
      summary: 'Registra propiedades en terreno, revisa los datos pendientes y comparte fichas en PDF o como texto editable.',
    },
  },
  '/rhumbid': {
    en: {
      title: 'Rhumb ID — Digital business cards | Rhumb Labs',
      summary: 'Create digital business cards and share them with a QR code, NFC tag, or web link.',
      socialImage: 'https://www.rhumblabs.com/images/rhumbid/social-card-v1.png',
    },
    es: {
      title: 'Rhumb ID — Tarjetas de presentación digitales | Rhumb Labs',
      summary: 'Crea tarjetas de presentación digitales y compártelas por QR, NFC o enlace web.',
    },
  },
  '/aris': {
    en: {
      title: 'Aris — Meeting assistant | Rhumb Labs',
      summary: 'Record meetings from the macOS menu bar, follow live transcripts, and generate meeting minutes. Aris processes meeting data on your Mac.',
    },
    es: {
      title: 'Aris — Asistente de reuniones | Rhumb Labs',
      summary: 'Graba reuniones desde la barra de menús de macOS, sigue la transcripción en vivo y genera actas. Aris procesa los datos de las reuniones en tu Mac.',
    },
  },
  '/pogo': {
    en: {
      title: 'Pogo — Climbing logbook | Rhumb Labs',
      summary: 'Log bouldering sessions, track your grades and attempts, and see your progress over time with Pogo.',
    },
    es: {
      title: 'Pogo — Bitácora de escalada | Rhumb Labs',
      summary: 'Registra tus sesiones de búlder, lleva un seguimiento de tus grados e intentos y consulta tu progreso con Pogo.',
    },
  },
  '/rhumbnav': {
    en: {
      title: 'RhumbNav — Flight planning and navigation | Rhumb Labs',
      summary: 'Plan flights, navigate VFR, and keep a digital pilot logbook with RhumbNav.',
    },
    es: {
      title: 'RhumbNav — Planificación de vuelo y navegación | Rhumb Labs',
      summary: 'Planifica vuelos, navega en VFR y lleva tu bitácora digital de piloto con RhumbNav.',
    },
  },
} satisfies Record<Product['route'], Record<Language, ProductMetadata>>;
