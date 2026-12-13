export const metadata = {
  title: 'Contact Eevagga | Plan Your Celebration',
  description: 'Get in touch with Eevagga to begin planning your celebration in Bengaluru.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Eevagga',
    url: 'https://www.eevagga.com/contact',
    type: 'website',
  },
};

import { Suspense } from 'react';
import Contact from '../../components/eevagga/pages/Contact';

export default function Page() {
  return <Suspense fallback={null}><Contact /></Suspense>;
}
