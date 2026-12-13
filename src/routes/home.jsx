import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLoaderData } from 'react-router';
import NavBar from '../components/NavBar';
import SplashScreen from '../components/SplashScreen';
import Hero from '../components/Hero';
import WhatIBring from '../components/WhatIBring';
import Projects from '../components/Projects';
import DeepDive from '../components/deepDive';
import Terminal from '../components/Terminal';
import Contact from '../components/Contact';
import { buildSeoMeta } from '../utils/seo';

const BOT_UA_REGEX =
  /bot|crawl|spider|slurp|google|bing|yandex|baidu|duckduck|facebook|twitter|linkedin|whatsapp|slack|discord|telegram|applebot|gptbot|oai-searchbot|chatgpt|claudebot|anthropic|perplexity|headlesschrome|prerender|lighthouse|pagespeed|curl|wget/i;

export async function loader({ request }) {
  const ua = request.headers.get('user-agent') || '';
  const cookie = request.headers.get('cookie') || '';
  const isBot = BOT_UA_REGEX.test(ua);
  const bootSeen = /(?:^|;\s*)portfolio_boot_seen=1/.test(cookie);
  const heroSeen = /(?:^|;\s*)portfolio_hero_seen=1/.test(cookie);
  return { isBot, bootSeen, heroSeen };
}

export function meta() {
  return buildSeoMeta({
    title: 'Actuarial Data Scientist & ML Engineer',
    description:
      'Actuarial Data Scientist and ML Engineer in Nairobi, Kenya. Building intelligent applications across analytics, NLP, AI and web development.',
    image: 'https://brianchege.com/og/home.png',
    url: 'https://brianchege.com',
    schema: {
      '@context': 'https://schema.org/',
      '@type': 'Person',
      name: 'Brian Chege',
      url: 'https://brianchege.com',
      jobTitle: 'Actuarial Data Scientist & Machine Learning Engineer',
      sameAs: ['https://linkedin.com/in/bchege', 'https://github.com/BC-254'],
    },
  });
}

export default function HomeRoute() {
  const { isBot, bootSeen, heroSeen } = useLoaderData();
  const [showSplash, setShowSplash] = useState(() => !(isBot || bootSeen));

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen key="splash" onInitialize={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      <div>
        <NavBar />
        <main>
          <div id="Home">
            <Hero ready={!showSplash} initialExpanded={isBot || heroSeen} />
          </div>

          <section id="Skills">
            <WhatIBring />
          </section>

          <section id="Work">
            <Projects />
          </section>

          <section id="deepDive">
            <DeepDive />
          </section>

          <section id="terminal">
            <Terminal />
          </section>

          <section id="Contact">
            <Contact />
          </section>
        </main>
      </div>
    </>
  );
}

