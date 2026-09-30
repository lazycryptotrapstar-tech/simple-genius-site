// JSON-LD for the home page, built from the same data the page renders so the
// structured data can't drift from the visible copy. scripts/prerender.mjs
// injects it into <head> of dist/index.html at build time.
import { PACKAGES, CARE_PLAN } from './packages';
import { FAQ } from './faq';
import { EMAIL, FOUNDER } from './site';

const SITE = 'https://simplegenius.io/';

// Cities Simple Genius serves in person. Dee confirms this list.
const DFW_CITIES = ['Dallas', 'Fort Worth', 'McKinney', 'Plano', 'Frisco', 'Allen', 'Richardson', 'Arlington'];

const offer = (p) => ({
  '@type': 'Offer',
  name: p.name,
  description: `${p.tagline}. ${p.forWho} Timeline: ${p.timeline}.`,
  url: `${SITE}#packages`,
  priceCurrency: 'USD',
  priceSpecification: {
    '@type': p.unit ? 'UnitPriceSpecification' : 'PriceSpecification',
    priceCurrency: 'USD',
    ...(p.from ? { minPrice: p.price } : { price: p.price }),
    ...(p.unit ? { unitText: 'MONTH' } : {}),
  },
  itemOffered: { '@type': 'Service', name: p.name, description: p.ships.join('; ') },
});

export function buildStructuredData() {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE}#business`,
    name: 'Simple Genius',
    alternateName: 'Simple Genius Consulting',
    url: SITE,
    logo: `${SITE}icon-512.png`,
    image: `${SITE}og-image.png`,
    email: EMAIL,
    description:
      'Simple Genius builds custom AI software for small businesses in Dallas–Fort Worth: AI phone receptionists, intake agents, quoting tools, and custom CRMs, live in weeks and owned by the client.',
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'McKinney',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
    areaServed: DFW_CITIES.map((name) => ({ '@type': 'City', name })),
    founder: {
      '@type': 'Person',
      name: FOUNDER.name,
      jobTitle: 'Founder',
      worksFor: { '@id': `${SITE}#business` },
    },
    knowsAbout: [
      'AI phone receptionists',
      'Conversational AI intake agents',
      'Quoting software',
      'Custom CRM development',
      'Workflow automation',
    ],
    makesOffer: [...PACKAGES, CARE_PLAN].map(offer),
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return [business, faq];
}

/** Serialize for a <script type="application/ld+json"> block ("<" escaped). */
export const toJsonLdScript = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
