export const metadata = {
  title: 'The Eevagga Way | How We Plan Celebrations',
  description: 'Our step-by-step process for planning celebrations — from the first conversation to the final moment.',
  alternates: { canonical: '/the-eevagga-way' },
  openGraph: {
    title: 'The Eevagga Way | Eevagga',
    url: 'https://www.eevagga.com/the-eevagga-way',
    type: 'website',
  },
};

import { Suspense } from 'react';
import EevaggaWay from '../../components/eevagga/pages/EevaggaWay';

export default function Page() {
  return <Suspense fallback={null}><EevaggaWay /></Suspense>;
}
