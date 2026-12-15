import type { Language } from '../context/LanguageContext';

export const legalDocumentTitles: Record<string, Record<Language, string>> = {
  'privacy-policy': { en: 'Privacy Policy', es: 'Política de privacidad' },
  'terms-of-use': { en: 'Terms of Use', es: 'Términos de uso' },
  'subscription-refund-policy': { en: 'Subscription & Refund Policy', es: 'Política de suscripción y reembolso' },
  'aviation-disclaimer': { en: 'Aviation Disclaimer', es: 'Descargo de responsabilidad de aviación' },
  'third-party-notices': { en: 'Third Party Notices', es: 'Avisos de terceros' },
  'company-legal': { en: 'Legal information', es: 'Información legal' },
  'company-privacy': { en: 'Company Privacy Policy', es: 'Política de privacidad de la empresa' },
  'delete-account': { en: 'Account Deletion', es: 'Eliminación de cuenta' },
};

const monthNumbers = new Map(['en', 'es'].flatMap((locale) => {
  const formatter = new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' });
  return Array.from({ length: 12 }, (_, index) => [
    formatter.format(new Date(Date.UTC(2000, index, 1))).toLowerCase(),
    String(index + 1).padStart(2, '0'),
  ] as const);
}));

function formatUpdateDate(date: string) {
  const isoDate = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoDate) {
    const [, year, month, day] = isoDate;
    return `${day}/${month}/${year}`;
  }

  const namedDate = date.match(/^(?:(\p{L}+) (\d{1,2}),|(\d{1,2})(?: de)? (\p{L}+)(?: de)?) (\d{4})$/iu);
  if (!namedDate) return date;

  const [, leadingMonth, trailingDay, leadingDay, trailingMonth, year] = namedDate;
  const month = monthNumbers.get((leadingMonth ?? trailingMonth).toLowerCase());
  const day = (leadingDay ?? trailingDay).padStart(2, '0');
  return month ? `${day}/${month}/${year}` : date;
}

export function formatLegalMarkdown(markdown: string, title: string, language: Language) {
  const lines = markdown.split(/\r?\n/);
  if (!lines[0].startsWith('# ')) return markdown;

  lines[0] = `# ${title}`;
  const updateLine = lines.findIndex((line, index) => index > 0 && line.trim() !== '');
  const metadata = lines[updateLine] ?? '';
  const version = metadata.match(/^versi[oó]n (\d{4}-\d{2}-\d{2}) · /i);
  const update = metadata.match(/^(?:\*\*)?(?:last updated?|última actualización):(?:\*\*)? (.+)$/i);
  const date = version?.[1] ?? update?.[1];

  if (date) {
    const label = language === 'es' ? 'Última actualización' : 'Last Update';
    lines[updateLine] = `${label}: ${formatUpdateDate(date)}`;
  }

  return lines.join('\n');
}
