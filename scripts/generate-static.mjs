import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build, createServer } from 'vite';

await build();

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });

try {
  const [{ default: App }, { default: Privacy }, { default: Terms }, { default: Faq }, { default: PressKit }, { getSeo, SITE_URL }, { faqs }] = await Promise.all([
    server.ssrLoadModule('/src/App.jsx'),
    server.ssrLoadModule('/src/Privacy.jsx'),
    server.ssrLoadModule('/src/Terms.jsx'),
    server.ssrLoadModule('/src/Faq.jsx'),
    server.ssrLoadModule('/src/PressKit.jsx'),
    server.ssrLoadModule('/src/seo.js'),
    server.ssrLoadModule('/src/Faq.jsx'),
  ]);
  const pages = { '/': App, '/privacy': Privacy, '/terms': Terms, '/faq': Faq, '/press': PressKit };
  const { isWinterHouseOpen } = await server.ssrLoadModule('/src/winterHouse.js');
  let template = await readFile(resolve('dist/index.html'), 'utf8');
  // Load the picture that is really at the top of the page first.
  if (isWinterHouseOpen()) {
    template = template.replace(/<link rel="preload" as="image"[^>]*>/, '<link rel="preload" as="image" href="/assets/winter-house.webp" imagesrcset="/assets/winter-house-800.webp 800w, /assets/winter-house.webp 1920w" imagesizes="(max-width: 760px) 660px, 100vw" fetchpriority="high" />');
  }

  const textContent = (node) => {
    if (node == null || typeof node === 'boolean') return '';
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(textContent).join(' ');
    return textContent(node.props?.children);
  };

  for (const [path, Page] of Object.entries(pages)) {
    const seo = getSeo(path);
    const canonical = `${SITE_URL}${path === '/' ? '/' : path}`;
    const content = renderToStaticMarkup(React.createElement(Page));
    const schemas = [...(seo.schema ? [seo.schema] : [])];
    if (path === '/faq') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.flatMap((section) => section.questions).map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: textContent(faq.a).replace(/\s+/g, ' ').trim() },
        })),
      });
    }
    if (path !== '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: seo.title.split(' | ')[0], item: canonical },
        ],
      });
    }

    let html = template
      .replace(/<title>.*?<\/title>/, `<title>${seo.title}</title>`)
      .replace(/(<meta name="description" content=")[^"]*(")/, `$1${seo.description}$2`)
      .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${seo.title}$2`)
      .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${seo.description}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`)
      .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${seo.title}$2`)
      .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${seo.description}$2`)
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`)
      .replace('<div id="root"></div>', `<div id="root">${content}</div>`)
      .replace('</head>', `${schemas.map((schema) => `<script type="application/ld+json" data-seo-schema>${JSON.stringify(schema)}</script>`).join('')}\n  </head>`);

    if (path !== '/') html = html.replace(/\s*<link rel="preload" as="image"[^>]*>/, '');
    const directory = path === '/' ? 'dist' : `dist${path}`;
    await mkdir(resolve(directory), { recursive: true });
    await writeFile(resolve(directory, 'index.html'), html);
  }
} finally {
  await server.close();
}
