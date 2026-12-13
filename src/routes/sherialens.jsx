import SheriaLens from '../components/sherialens';
import { buildSeoMeta } from '../utils/seo';

export function meta() {
  return buildSeoMeta({
    title: 'SheriaLens',
    description: 'The definitive AI legal research assistant built specifically for Kenya.',
    image: 'https://brianchege.com/og/sherialens.png',
    url: 'https://brianchege.com/sherialens',
    schema: {
      '@context': 'https://schema.org/',
      '@type': 'SoftwareApplication',
      name: 'SheriaLens',
      applicationCategory: 'LegalApplication',
      operatingSystem: 'Web',
      description: 'The definitive AI legal research assistant built specifically for Kenya.',
    },
  });
}

export default function SheriaLensRoute() {
  return <SheriaLens />;
}
