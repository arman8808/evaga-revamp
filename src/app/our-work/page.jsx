export const metadata = {
  title: 'Our Work | Celebrations We Have Planned | Eevagga',
  description: 'A look at some of the celebrations we have planned across Bengaluru — baby showers, birthdays, weddings and more.',
  alternates: { canonical: '/our-work' },
  openGraph: {
    title: 'Our Work | Eevagga',
    url: 'https://www.eevagga.com/our-work',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OurWork from '../../components/eevagga/pages/OurWork';

export default function Page() {
  return <Suspense fallback={null}><OurWork /></Suspense>;
}
