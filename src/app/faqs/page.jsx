export const metadata = {
  title: 'FAQs | Eevagga Celebration Planning',
  description: 'Answers to the questions families most commonly ask before planning a celebration with Eevagga.',
  alternates: { canonical: '/faqs' },
  openGraph: {
    title: 'FAQs | Eevagga',
    url: 'https://www.eevagga.com/faqs',
    type: 'website',
  },
};

import { Suspense } from 'react';
import FAQsPage from '../../components/eevagga/pages/FAQsPage';

export default function Page() {
  return <Suspense fallback={null}><FAQsPage /></Suspense>;
}
