const SITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Brian Chege',
  url: 'https://brianchege.com',
};

export function buildSeoMeta({ title, description, image, url, schema }) {
  const fullTitle = `Brian Chege | ${title}`;
  const meta = [
    { title: fullTitle },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:site_name', content: 'Brian Chege' },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:image', content: image },
    { property: 'og:url', content: url },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: fullTitle },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
    { 'script:ld+json': SITE_SCHEMA },
  ];

  if (schema) {
    meta.push({ 'script:ld+json': schema });
  }

  return meta;
}

