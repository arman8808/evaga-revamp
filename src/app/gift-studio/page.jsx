import { Suspense } from 'react';
import { ogImages } from '../_seo';
import UnitPage from '../../components/eevagga/pages/UnitPage';

export const metadata = {
  title: 'Eevagga Gift Studio | Celebration Gifting in Bengaluru',
  description: 'Thoughtful celebration gifts and keepsakes chosen to feel personal long after the day. Curated return gifts, hampers and personalised tokens for every occasion.',
  alternates: { canonical: '/gift-studio' },
  openGraph: {
    title: 'Eevagga Gift Studio | Celebration Gifting',
    description: 'A thoughtful gesture, beautifully given. Curated celebration gifts and keepsakes for families in Bengaluru.',
    url: 'https://www.eevagga.com/gift-studio',
    siteName: 'Eevagga',
    type: 'website',
    images: ogImages,
  },
};

const config = {
  eyebrow: 'Eevagga Gift Studio',
  headline: 'A thoughtful gesture, beautifully given.',
  heroSubtitle: 'Celebration gifts and keepsakes chosen to feel personal long after the day.',
  heroImage: '/service-pages/birthday-gallery-3.png',
  heroImageAlt: 'Curated celebration gift hampers by Eevagga Gift Studio',
  philosophy: {
    heading: 'A gift should feel like a continuation of the celebration.',
    body: [
      'Not an afterthought. We focus on the moment of receiving, the usefulness of the object and the beauty of its presentation.',
      'Whether you are considering return gifts, welcome hampers or a meaningful gesture for a family occasion, we discuss audience, quantity, budget and any personalisation required — then source, assemble and deliver.',
    ],
  },
  capabilities: [
    {
      title: 'Curated Selection',
      desc: 'Gifts appropriate to the occasion and the recipients — thoughtfully chosen, never generic.',
    },
    {
      title: 'Personal Touches',
      desc: 'Custom messaging, coordinated packaging and presentation that makes the gift feel intentional.',
    },
    {
      title: 'Fulfilment Planning',
      desc: 'Approval samples, accurate counts, delivery timelines and on-event distribution — handled with care.',
    },
  ],
  process: [
    { n: '01', title: 'Brief & audience', desc: 'Who are the recipients, what is the occasion, and what feeling should the gift leave?' },
    { n: '02', title: 'Curation & sample', desc: 'We propose options, share samples for approval and confirm quantities.' },
    { n: '03', title: 'Deliver & present', desc: 'Beautifully packaged, on time — ready to hand out at your celebration.' },
  ],
  gallery: [
    { src: '/service-pages/birthday-gallery-3.png', alt: 'Gift hampers for a celebration' },
    { src: '/service-pages/baby-shower-gallery-1.png', alt: 'Baby shower return gifts' },
    { src: '/service-pages/birthday-gallery-1.png', alt: 'Birthday keepsake packaging' },
    { src: '/service-pages/house-warming-gallery-1.png', alt: 'Housewarming welcome hamper' },
  ],
  ctaHeadline: 'Let us find the perfect gift.',
  ctaBody: 'Share the occasion, the recipients and the feeling you want to leave. We will take care of the rest.',
  ctaLabel: 'Discuss Your Gifting',
};

export default function Page() {
  return <Suspense fallback={null}><UnitPage config={config} /></Suspense>;
}
