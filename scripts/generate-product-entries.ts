import { readFileSync, writeFileSync } from 'node:fs';
import { productMetadata, type ProductMetadata } from '../src/data/productMetadata';

const html = readFileSync('dist/index.html', 'utf8');

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

for (const [route, { en }] of Object.entries<{ en: ProductMetadata }>(productMetadata)) {
  const socialTags = en.socialImage
    ? `\n    <meta property="og:title" content="${escapeHtml(en.title)}" />\n    <meta property="og:description" content="${escapeHtml(en.summary)}" />\n    <meta property="og:image" content="${escapeHtml(en.socialImage)}" />\n    <meta name="twitter:card" content="summary_large_image" />`
    : '';
  const page = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${escapeHtml(en.title)}</title>\n    <meta name="description" content="${escapeHtml(en.summary)}" data-product />${socialTags}`,
  );

  writeFileSync(`dist${route}.html`, page);
}
