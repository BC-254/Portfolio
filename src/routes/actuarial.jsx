import ActuarialAIBlog from '../components/Actuarial';
import { buildSeoMeta } from '../utils/seo';

export function meta() {
  return buildSeoMeta({
    title: 'Actuarial Blog',
    description: 'The future of actuarial science in the AI era.',
    image: 'https://brianchege.com/og/actuarial.png',
    url: 'https://brianchege.com/actuarial',
    schema: {
      '@context': 'https://schema.org/',
      '@type': 'Article',
      headline: 'The future of actuarial science in the AI era',
      author: {
        '@type': 'Person',
        name: 'Brian Chege',
      },
    },
  });
}

export default function ActuarialRoute() {
  return <ActuarialAIBlog />;
}

