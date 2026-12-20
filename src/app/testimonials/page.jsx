export const metadata = {
  title: 'Testimonials | What Families Say About Eevagga',
  description: 'Read genuine testimonials from families whose celebrations Eevagga has planned across Bengaluru.',
  alternates: { canonical: '/testimonials' },
  openGraph: {
    title: 'Testimonials | Eevagga',
    url: 'https://www.eevagga.com/testimonials',
    type: 'website',
  },
};

import { Suspense } from 'react';
import Reviews from '../../components/eevagga/pages/Reviews';

export default function Page() {
  return <Suspense fallback={null}><Reviews /></Suspense>;
}
