import AboutPage from '../components/About';
import { buildSeoMeta } from '../utils/seo';

export function meta() {
  return buildSeoMeta({
    title: 'About',
    description: 'Learn more about my background, education, and technical ecosystem.',
    image: 'https://brianchege.com/og/about.png',
    url: 'https://brianchege.com/about',
    schema: {
      '@context': 'https://schema.org/',
      '@type': 'Person',
      name: 'Brian Chege',
      url: 'https://brianchege.com/about',
      jobTitle: 'Actuarial Data Scientist & Machine Learning Engineer',
      sameAs: ['https://linkedin.com/in/bchege', 'https://github.com/BC-254'],
    },
  });
}

export default function AboutRoute() {
  return <AboutPage />;
}

