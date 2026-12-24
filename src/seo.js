export const SITE_URL = 'https://theforgottenhouse.wajeeha.dev';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.theforgottenhouse.game';

const image = `${SITE_URL}/assets/og-image.jpg`;

export const pageSeo = {
  '/': {
    title: 'The Forgotten House | Hidden Object Mystery Game',
    description: 'Play The Forgotten House, a free hidden-object mystery game for Android. Explore hand-painted rooms, solve puzzles, and uncover the truth across 25 chapters.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: 'The Forgotten House',
          description: 'The official website for The Forgotten House hidden-object mystery game.',
          inLanguage: 'en',
        },
        {
          '@type': 'Person',
          '@id': `${SITE_URL}/#developer`,
          name: 'Wajeeha Khalil',
          jobTitle: 'Game developer and publisher',
          email: 'mailto:heyitswajeeha@gmail.com',
        },
        {
          '@type': ['VideoGame', 'SoftwareApplication'],
          '@id': `${SITE_URL}/#game`,
          name: 'The Forgotten House',
          alternateName: 'The Forgotten House: A Hidden-Object Mystery',
          url: `${SITE_URL}/`,
          image,
          description: 'A free, story-driven hidden-object mystery game for Android with hand-painted rooms, environmental puzzles, and 25 chapters.',
          applicationCategory: 'GameApplication',
          applicationSubCategory: 'Hidden-object puzzle adventure',
          operatingSystem: 'Android 7.0 or later',
          genre: ['Hidden object', 'Mystery', 'Puzzle', 'Adventure'],
          gamePlatform: ['Android', 'Google Play'],
          playMode: 'SinglePlayer',
          contentRating: 'PEGI 7',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: PLAY_STORE_URL },
          author: { '@id': `${SITE_URL}/#developer` },
          publisher: { '@id': `${SITE_URL}/#developer` },
          datePublished: '2026-11-06',
          dateModified: '2026-12-24',
          screenshot: ['manor', 'boathouse', 'sanatorium'].map((name) => `${SITE_URL}/assets/${name}.webp`),
          installUrl: PLAY_STORE_URL,
          sameAs: [PLAY_STORE_URL],
        },
      ],
    },
  },
  '/faq': {
    title: 'The Forgotten House FAQ | Gameplay & Android Help',
    description: 'Get answers about The Forgotten House gameplay, hints, internet requirements, saving, Android requirements, ads, locations, and technical support.',
  },
  '/press': {
    title: 'The Forgotten House Press Kit | Game Facts & Media',
    description: 'Find official The Forgotten House game facts, descriptions, features, story details, release information, artwork, and press contact details.',
  },
  '/privacy': {
    title: 'Privacy Policy | The Forgotten House',
    description: 'Read how The Forgotten House game and website handle saved progress, device information, Google AdMob advertising, and your privacy choices.',
  },
  '/terms': {
    title: 'Terms of Service | The Forgotten House',
    description: 'Read the terms for downloading and playing The Forgotten House, including your game licence, saved progress, advertising, and acceptable use.',
  },
};

export function getSeo(pathname) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return { path, ...(pageSeo[path] || {
    title: 'Page Not Found | The Forgotten House',
    description: 'The requested page does not exist. Return to The Forgotten House official website.',
    robots: 'noindex, follow',
  }) };
}

export function applySeo(pathname) {
  const seo = getSeo(pathname);
  const canonical = `${SITE_URL}${seo.path === '/' ? '/' : seo.path}`;
  const setMeta = (selector, attribute, value) => {
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement('meta');
      const [key, value] = selector.match(/^\w+\[(\w+)="([^"]+)"/)?.slice(1) || [];
      if (key) element.setAttribute(key, value);
      document.head.appendChild(element);
    }
    element.setAttribute(attribute, value);
  };

  document.title = seo.title;
  setMeta('meta[name="description"]', 'content', seo.description);
  setMeta('meta[name="robots"]', 'content', seo.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  setMeta('meta[property="og:title"]', 'content', seo.title);
  setMeta('meta[property="og:description"]', 'content', seo.description);
  setMeta('meta[property="og:url"]', 'content', canonical);
  setMeta('meta[name="twitter:title"]', 'content', seo.title);
  setMeta('meta[name="twitter:description"]', 'content', seo.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);

  const schemas = [...(seo.schema ? [seo.schema] : []), ...(seo.path !== '/' && !seo.robots ? [{
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: seo.title.split(' | ')[0], item: canonical },
    ],
  }] : [])];
  if (!document.head.querySelector('script[data-seo-schema]')) schemas.forEach((schema) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.seoSchema = 'true';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
}
