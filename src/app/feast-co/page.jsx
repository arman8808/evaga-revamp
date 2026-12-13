import { Suspense } from 'react';
import { ogImages } from '../_seo';
import UnitPage from '../../components/eevagga/pages/UnitPage';

export const metadata = {
  title: 'Eevagga Feast Co. | Celebration Catering & Hospitality in Bengaluru',
  description: 'Thoughtful menus and guest experiences for the gatherings that matter. Eevagga Feast Co. brings curated food and warm hospitality to every celebration.',
  alternates: { canonical: '/feast-co' },
  openGraph: {
    title: 'Eevagga Feast Co. | Celebration Catering & Hospitality',
    description: 'Hospitality remembered in every detail. Curated menus and attentive service for celebrations in Bengaluru.',
    url: 'https://www.eevagga.com/feast-co',
    siteName: 'Eevagga',
    type: 'website',
    images: ogImages,
  },
};

const config = {
  eyebrow: 'Eevagga Feast Co.',
  headline: 'Hospitality remembered in every detail.',
  heroSubtitle: 'Thoughtful menus and guest experiences for the gatherings that matter.',
  heroImage: '/service-pages/birthday-gallery-2.png',
  heroImageAlt: 'Celebration food spread by Eevagga Feast Co.',
  philosophy: {
    heading: 'Food brings people together.',
    body: [
      'The finest celebration menus consider not just flavour, but the people at the table, the flow of service and the practical details behind every plate.',
      'We begin with your guest profile, dietary requirements, timing and preferred style of service — then clarify whether food is delivered by approved catering partners and share a suitable proposal.',
    ],
  },
  capabilities: [
    {
      title: 'Menu Curation',
      desc: 'The right balance of cuisines, courses and service styles for the occasion, your guests and the venue.',
    },
    {
      title: 'Service Planning',
      desc: 'Food counters, pacing, staffing and the full guest journey from arrival to dessert — coordinated with care.',
    },
    {
      title: 'Dietary Care',
      desc: 'Clearly captured requirements, partner-confirmed arrangements and labelled service for every guest.',
    },
  ],
  process: [
    { n: '01', title: 'Understand your guests', desc: 'Guest count, dietary needs, occasion type and the service style you have in mind.' },
    { n: '02', title: 'Menu & scope proposal', desc: 'A curated menu, service plan and clear commercial scope for your review.' },
    { n: '03', title: 'Deliver with warmth', desc: 'Professional setup, attentive service and clean wrap-up — handled end to end.' },
  ],
  gallery: [
    { src: '/service-pages/birthday-gallery-2.png', alt: 'Celebration catering setup' },
    { src: '/service-pages/birthday-gallery-1.png', alt: 'Food counter at a birthday celebration' },
    { src: '/service-pages/baby-shower-gallery-1.png', alt: 'Baby shower refreshments' },
    { src: '/service-pages/house-warming-hero.png', alt: 'Housewarming feast spread' },
  ],
  ctaHeadline: 'Let us plan the feast.',
  ctaBody: 'Tell us your occasion, guest count and what kind of experience you have in mind. We will take it from there.',
  ctaLabel: 'Discuss Your Menu',
};

export default function Page() {
  return <Suspense fallback={null}><UnitPage config={config} /></Suspense>;
}
