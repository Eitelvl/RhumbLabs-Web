import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CaptaDeletionContent } from '../src/components/CaptaDeletionContent.tsx';
import { formatLegalMarkdown, legalDocumentTitles } from '../src/data/legalPresentation.ts';

const root = process.cwd();

const products = [
  { id: 'pogo', name: 'Pogo', documents: ['privacy-policy', 'terms-of-use'] },
  { id: 'aris', name: 'Aris', documents: ['privacy-policy', 'terms-of-use', 'third-party-notices'] },
  {
    id: 'rhumbnav',
    name: 'RhumbNav',
    documents: ['privacy-policy', 'terms-of-use', 'aviation-disclaimer', 'third-party-notices', 'subscription-refund-policy'],
  },
  {
    id: 'rhumbid',
    name: 'Rhumb ID',
    documents: ['privacy-policy', 'terms-of-use', 'subscription-refund-policy'],
    routes: {
      'privacy-policy': 'legal/rhumbid/privacy-policy',
      'terms-of-use': 'legal/rhumbid/terms-of-use',
      'subscription-refund-policy': 'legal/rhumbid/subscription-refund-policy',
    },
    defaultLanguage: 'es',
  },
  {
    id: 'capta',
    name: 'Capta',
    documents: ['privacy-policy', 'terms-of-use', 'subscription-refund-policy', 'delete-account'],
    routes: {
      'privacy-policy': 'legal/capta/privacy-policy',
      'terms-of-use': 'legal/capta/terms-of-use',
      'subscription-refund-policy': 'legal/capta/subscription-refund-policy',
      'delete-account': 'capta/delete-account',
    },
    defaultLanguage: 'es',
  },
  {
    id: 'quadron',
    name: 'Quadron',
    documents: ['privacy-policy', 'terms-of-use', 'subscription-refund-policy', 'delete-account'],
    routes: {
      'privacy-policy': 'legal/quadron/privacy-policy',
      'terms-of-use': 'legal/quadron/terms-of-use',
      'subscription-refund-policy': 'legal/quadron/subscription-refund-policy',
      'delete-account': 'quadron/delete-account',
    },
  },
  {
    id: 'yahoraque',
    name: '¿Y ahora qué? / What Now?',
    documents: ['privacy-policy', 'terms-of-use', 'subscription-refund-policy', 'delete-account'],
    routes: {
      'privacy-policy': 'legal/yahoraque/privacy-policy',
      'terms-of-use': 'legal/yahoraque/terms-of-use',
      'subscription-refund-policy': 'legal/yahoraque/subscription-refund-policy',
      'delete-account': 'yahoraque/delete-account',
    },
    defaultLanguage: 'es',
  },
];

function writeDocument({ id, name, routes = {}, defaultLanguage = 'en' }, document) {
  const otherLanguage = defaultLanguage === 'es' ? 'en' : 'es';
  const isDeletion = id === 'capta' && document === 'delete-account';
  const supportsLanguageQuery = !isDeletion && (id === 'rhumbid' || id === 'capta' || id === 'quadron' || id === 'yahoraque');
  const destination = join(root, 'public', (routes[document] ?? `static-legal/${id}/${document}`) + '.html');
  const titles = legalDocumentTitles[document];
  const sections = Object.fromEntries(['es', 'en'].map(language => {
    if (isDeletion) {
      return [language, renderToStaticMarkup(React.createElement(CaptaDeletionContent, { language }))];
    }
    const languageSuffix = id === 'rhumbnav' && language === 'en' ? '' : `-${language}`;
    const markdown = readFileSync(join(root, 'src/data/legal', `${id}-${document}${languageSuffix}.md`), 'utf8');
    const keepSourceHeading = id === 'rhumbnav' || id === 'quadron' || id === 'yahoraque';
    const content = keepSourceHeading ? markdown : formatLegalMarkdown(markdown, titles[language], language);
    const markup = renderToStaticMarkup(React.createElement(ReactMarkdown, { remarkPlugins: [remarkGfm] }, content));
    return [language, `<article lang="${language}">${markup}</article>`];
  }));

  const html = `<!doctype html>
<html lang="${defaultLanguage}" data-language="${defaultLanguage}" class="${isDeletion ? 'standalone-deletion capta-deletion-page' : 'standalone-legal'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${titles.en} / ${titles.es} — ${name} | Rhumb Labs</title>${isDeletion ? `
  <meta name="description" content="Request deletion of your Capta account and associated data. Solicita la eliminación de tu cuenta de Capta y los datos asociados.">` : `
  <style>
    :root { font-family: system-ui, -apple-system, sans-serif; line-height: 1.65; }
    body { max-width: 800px; margin: 0 auto; padding: 24px 20px 80px; }
    header { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding-bottom: 24px; border-bottom: 1px solid #8885; }
    a { color: #11a8fd; }
    button { padding: 8px 14px; border: 1px solid #8888; border-radius: 999px; background: transparent; color: inherit; cursor: pointer; font: inherit; }
    main { padding-top: 28px; overflow-wrap: anywhere; }
    h1, h2, h3 { line-height: 1.2; }
    h2 { margin-top: 2em; }
    li { margin: 0.45em 0; }
    [data-language="es"] [lang="en"], [data-language="en"] [lang="es"] { display: none; }
  </style>`}
  <script>
${supportsLanguageQuery ? `    const requestedLanguage = new URLSearchParams(location.search).get('lang');
    let preferredLanguage = '${defaultLanguage}';
    try { preferredLanguage = localStorage.getItem('site-language-v2') || preferredLanguage; } catch {}
    const language = requestedLanguage === 'es' || requestedLanguage === 'en' ? requestedLanguage : preferredLanguage;
    document.documentElement.dataset.language = language === 'en' ? 'en' : 'es';
    document.documentElement.lang = document.documentElement.dataset.language;` : `    try { document.documentElement.dataset.language = localStorage.getItem('site-language-v2') === '${otherLanguage}' ? '${otherLanguage}' : '${defaultLanguage}'; document.documentElement.lang = document.documentElement.dataset.language; } catch {}`}
  </script>
  <link rel="stylesheet" href="/styles/standalone-2000.css">${isDeletion ? `
  <link rel="stylesheet" href="/styles/capta-deletion.css">` : ''}
</head>
<body>
  <header${isDeletion ? ' class="capta-deletion-site-header"' : ''}><a href="${isDeletion ? '/' : '/legal'}">${isDeletion ? 'RhumbLabs' : `Rhumb Labs · ${name}`}</a><button id="language-toggle" type="button" aria-label="${defaultLanguage === 'es' ? 'Cambiar a inglés' : 'Switch to Spanish'}">EN / ES</button></header>
  <main>${sections.es}${sections.en}</main>${isDeletion ? `
  <footer><a href="/legal"><span lang="es">Centro legal</span><span lang="en">Legal Center</span></a></footer>` : ''}
  <script>
${defaultLanguage === 'es' || id === 'rhumbnav' || id === 'quadron' ? `    document.getElementById('language-toggle').setAttribute('aria-label', document.documentElement.lang === 'es' ? 'Cambiar a inglés' : 'Switch to Spanish');
` : ''}    document.getElementById('language-toggle').addEventListener('click', function () {
      var next = document.documentElement.dataset.language === 'es' ? 'en' : 'es';
      document.documentElement.dataset.language = next;
      document.documentElement.lang = next;${id === 'quadron' ? `
      var pageUrl = new URL(window.location.href);
      pageUrl.searchParams.set('lang', next);
      history.replaceState(null, '', pageUrl);` : ''}
      this.setAttribute('aria-label', next === 'es' ? 'Cambiar a inglés' : 'Switch to Spanish');
      try { localStorage.setItem('site-language-v2', next); } catch {}
    });
  </script>
</body>
</html>
`;
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, html);
}

for (const product of products) {
  for (const document of product.documents) writeDocument(product, document);
}
