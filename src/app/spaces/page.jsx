import { Suspense } from 'react';
import { ogImages } from '../_seo';
import UnitPage from '../../components/eevagga/pages/UnitPage';

export const metadata = {
  title: 'Eevagga Spaces | Celebration Venues in Bengaluru',
  description: 'Considered venues for celebrations that deserve the perfect setting. Eevagga Spaces helps you find the right place for your occasion in Bengaluru.',
  alternates: { canonical: '/spaces' },
  openGraph: {
    title: 'Eevagga Spaces | Celebration Venues in Bengaluru',
    description: 'The right place changes everything. Curated venue discovery and coordination for celebrations in Bengaluru.',
    url: 'https://www.eevagga.com/spaces',
    siteName: 'Eevagga',
    type: 'website',
    images: ogImages,
  },
};

const config = {
  eyebrow: 'Eevagga Spaces',
  headline: 'The right place changes everything.',
  heroSubtitle: 'Considered venues for celebrations that deserve the perfect setting.',
  heroImage: '/service-pages/house-warming-hero.png',
  heroImageAlt: 'Celebration venue styled by Eevagga Spaces',
  philosophy: {
    heading: 'A space is more than its capacity.',
    body: [
      'Light, arrival, flow, privacy and the feeling of being there all shape how guests remember an occasion. The right venue is the one that serves the people and the moment — not simply the one with the most space.',
      'Tell us your guest count, preferred neighbourhood, atmosphere and event requirements. We discuss suitable venue options where partnerships and availability permit, with all arrangements stated accurately.',
    ],
  },
  capabilities: [
    {
      title: 'The Right Fit',
      desc: 'Location, capacity and the character of the space — matched to your occasion, guest profile and vision.',
    },
    {
      title: 'Practical Clarity',
      desc: 'Access, permissions, food restrictions, parking and timing — everything you need before you commit.',
    },
    {
      title: 'Seamless Coordination',
      desc: 'The selected venue integrated with your full event brief, so the day flows without fragmentation.',
    },
  ],
  process: [
    { n: '01', title: 'Share your brief', desc: 'Occasion, guest count, neighbourhood preference, atmosphere and must-haves.' },
    { n: '02', title: 'Venue shortlist', desc: 'We present options with practical details — access, pricing and availability.' },
    { n: '03', title: 'Confirm & coordinate', desc: 'Venue confirmed, then integrated with décor, food and event planning.' },
  ],
  gallery: [
    { src: '/service-pages/house-warming-hero.png', alt: 'Celebration venue by Eevagga Spaces' },
    { src: '/service-pages/house-warming-gallery-1.png', alt: 'Intimate venue setting' },
    { src: '/service-pages/birthday-gallery-4.png', alt: 'Birthday celebration venue' },
    { src: '/service-pages/birthday-gallery-1.png', alt: 'Styled event space' },
  ],
  ctaHeadline: 'Find the perfect setting.',
  ctaBody: 'Share your occasion and what you are looking for. We will help you find a venue that feels right.',
  ctaLabel: 'Discuss Your Venue',
};

export default function Page() {
  return <Suspense fallback={null}><UnitPage config={config} /></Suspense>;
}
