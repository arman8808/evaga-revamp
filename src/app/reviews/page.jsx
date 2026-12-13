export const metadata = {
  title: 'Family Reviews | What People Say About Eevagga',
  description: 'Read genuine reviews from families whose celebrations Eevagga has planned across Bengaluru.',
  alternates: { canonical: '/reviews' },
  openGraph: {
    title: 'Family Reviews | Eevagga',
    url: 'https://www.eevagga.com/reviews',
    type: 'website',
  },
};

import { Suspense } from 'react';
import Reviews from '../../components/eevagga/pages/Reviews';

export default function Page() {
  return <Suspense fallback={null}><Reviews /></Suspense>;
}
