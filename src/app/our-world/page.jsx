export const metadata = {
  title: 'Our World | Specialist Teams at Eevagga',
  description: 'Meet the specialist teams inside Eevagga — each focused on a distinct kind of celebration.',
  alternates: { canonical: '/our-world' },
  openGraph: {
    title: 'Our World | Eevagga',
    url: 'https://www.eevagga.com/our-world',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OurWorld from '../../components/eevagga/pages/OurWorld';

export default function Page() {
  return <Suspense fallback={null}><OurWorld /></Suspense>;
}
