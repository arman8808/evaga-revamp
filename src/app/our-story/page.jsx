export const metadata = {
  title: 'Our Story | Eevagga — A Celebration Brand from Bengaluru',
  description: 'How Eevagga began, what we believe in, and why we care deeply about every celebration we plan.',
  alternates: { canonical: '/our-story' },
  openGraph: {
    title: 'Our Story | Eevagga',
    url: 'https://www.eevagga.com/our-story',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OurStory from '../../components/eevagga/pages/OurStory';

export default function Page() {
  return <Suspense fallback={null}><OurStory /></Suspense>;
}
