import { Suspense } from 'react';
import { ogImages } from '../_seo';
import UnitPage from '../../components/eevagga/pages/UnitPage';

export const metadata = {
  title: 'Eevagga Decor Co. | Celebration Design & Production in Bengaluru',
  description: 'Design, production and detail-led styling for celebrations with presence. Eevagga Decor Co. brings bespoke concepts and in-house fabrication to every occasion.',
  alternates: { canonical: '/decor-co' },
  openGraph: {
    title: 'Eevagga Decor Co. | Celebration Design & Production',
    description: 'Spaces made to be remembered. Bespoke design, fabrication and on-site styling for celebrations in Bengaluru.',
    url: 'https://www.eevagga.com/decor-co',
    siteName: 'Eevagga',
    type: 'website',
    images: ogImages,
  },
};

const config = {
  eyebrow: 'Eevagga Decor Co.',
  headline: 'Spaces made to be remembered.',
  heroSubtitle: 'Design, production and detail-led styling for celebrations with presence.',
  heroImage: '/service-pages/birthday-gallery-1.png',
  heroImageAlt: 'Eevagga Decor Co. team styling a celebration venue',
  philosophy: {
    heading: 'The art of atmosphere.',
    body: [
      'Every celebration has a feeling. We design spaces that bring it to life — through thoughtful concepts, bespoke themes, rich materials and immersive detailing.',
      'A memorable setting begins with an idea and depends on many small decisions executed well. Eevagga Decor Co. explores how space, form, texture, lighting and detail can work together as one experience.',
    ],
  },
  capabilities: [
    {
      title: 'Concept & Design',
      desc: 'Theme direction, spatial composition, material references and visual storytelling tailored to your celebration.',
    },
    {
      title: 'Fabrication & Production',
      desc: 'In-house production, custom structures and fine finishing for distinctive setups that hold up through the event.',
    },
    {
      title: 'On-site Styling',
      desc: 'Expert installation, visual checks and last-mile detailing for a flawless, event-ready handover.',
    },
  ],
  process: [
    { n: '01', title: 'Understand the brief', desc: 'We begin with the occasion, scale, palette and the feeling you want in the room.' },
    { n: '02', title: 'Concept & proposal', desc: 'A moodboard, production plan and commercial scope — ready for your review.' },
    { n: '03', title: 'Build & install', desc: 'Our team fabricates, installs and styles — with on-site presence through the event.' },
  ],
  gallery: [
    { src: '/service-pages/birthday-gallery-1.png', alt: 'Birthday celebration setup by Eevagga Decor Co.' },
    { src: '/service-pages/birthday-gallery-2.png', alt: 'Floral decor arrangement' },
    { src: '/service-pages/house-warming-gallery-1.png', alt: 'Housewarming celebration decor' },
    { src: '/service-pages/baby-shower-gallery-1.png', alt: 'Baby shower styling by Eevagga Decor Co.' },
  ],
  ctaHeadline: 'Bring your vision to life.',
  ctaBody: 'Share your celebration idea with our design team and let\'s create a space that feels uniquely yours.',
  ctaLabel: 'Book a Design Consultation',
};

export default function Page() {
  return <Suspense fallback={null}><UnitPage config={config} /></Suspense>;
}
